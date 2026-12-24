import React, { useState, useEffect, useRef } from "react";
import { trackLead, trackEvent } from "../../lib/analytics";
import { getLeadSource } from "../../lib/leadSource";
import { trapTab } from "../../lib/trapTab";
import { X, Calendar as CalendarIcon, Clock, ChevronRight, ChevronLeft, CheckCircle2 } from "lucide-react";
import { useLenis } from 'lenis/react';
import "./BookingModal.css";
import { bookingAnchorFor, OPEN_BOOKING_EVENT } from "./bookingTrigger";
import { FOOTER_SERVICE_KEYWORDS, FOOTER_ALL_SERVICES } from "../HomepageV2/footerData";

const TIME_SLOTS = [
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "01:00 PM",
  "02:00 PM",
  "03:00 PM",
  "04:00 PM",
  "05:00 PM",
  "06:00 PM",
];

/* YYYY-MM-DD from the calendar's local date: the server keys slots on this */
const isoOf = (d) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

/* Slots are in IST. Hide start times that have already passed in India,
   whatever the visitor's own time zone is; west of India "today" can already
   be yesterday there. */
function slotPassed(date, time) {
  const ist = new Date(Date.now() + (330 + new Date().getTimezoneOffset()) * 60000);
  if (isoOf(date) !== isoOf(ist)) return isoOf(date) < isoOf(ist);
  const [hm, ap] = time.split(" ");
  let h = Number(hm.split(":")[0]) % 12;
  if (ap === "PM") h += 12;
  return h <= ist.getHours();
}

export default function BookingModal({ openOnMount = false }) {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState(1); // 1: Date & Time, 2: Form, 3: Success
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [taken, setTaken] = useState([]);
  const [loadingSlots, setLoadingSlots] = useState(false);
  
  const lenis = useLenis();
  /* first field touched in this opening of the popup: the booking form was started */
  const started = useRef(false);
  const dialogRef = useRef(null);
  const markStarted = () => {
    if (started.current) return;
    started.current = true;
    trackEvent("form_start", { form: "consultation_booking" });
  };

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "",
    customService: "",
    message: "",
  });

  useEffect(() => {
    // Listen for custom event or clicks on specific links
    const handleOpen = () => {
      trackEvent("booking_open", { page_path: window.location.pathname });
      started.current = false;
      setIsOpen(true);
      setStep(1);
      setSelectedDate(null);
      setSelectedTime(null);
      setFormData({ name: "", email: "", phone: "", company: "", service: "", customService: "", message: "" });
    };

    const handleGlobalClick = (e) => {
      if (bookingAnchorFor(e)) {
        e.preventDefault();
        handleOpen();
      }
    };

    window.addEventListener(OPEN_BOOKING_EVENT, handleOpen);
    document.addEventListener("click", handleGlobalClick, { capture: true });
    /* mounted by the click that asked for it (see BookingGate in App.jsx) */
    if (openOnMount) handleOpen();

    return () => {
      window.removeEventListener(OPEN_BOOKING_EVENT, handleOpen);
      document.removeEventListener("click", handleGlobalClick, { capture: true });
    };
  }, [openOnMount]);

  /* Which times are already booked for the chosen date. */
  useEffect(() => {
    if (!selectedDate) { setTaken([]); return; }
    let live = true;
    setLoadingSlots(true);
    fetch(`/api/contact?slots=${isoOf(selectedDate)}`)
      .then((r) => (r.ok ? r.json() : { taken: [] }))
      .then((j) => { if (live) setTaken(Array.isArray(j.taken) ? j.taken : []); })
      .catch(() => { if (live) setTaken([]); })
      .finally(() => { if (live) setLoadingSlots(false); });
    return () => { live = false; };
  }, [selectedDate]);

  // Lock scroll
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
      document.body.classList.add("booking-modal-open");
      if (lenis) lenis.stop();
    } else {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
      document.body.classList.remove("booking-modal-open");
      if (lenis) lenis.start();
    }
    
    return () => {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
      document.body.classList.remove("booking-modal-open");
      if (lenis) lenis.start();
    };
  }, [isOpen, lenis]);

  /* Keyboard users land in the popup, can leave with Escape, and go back to the link they used */
  useEffect(() => {
    if (!isOpen) return;
    const opener = document.activeElement;
    dialogRef.current?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") setIsOpen(false);
      trapTab(e, dialogRef.current);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      opener?.focus?.({ preventScroll: true });
    };
  }, [isOpen]);

  if (!isOpen) return null;

  // Calendar logic
  const daysInMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1).getDay();
  
  const handlePrevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  };
  
  const handleNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  };

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const renderCalendar = () => {
    const days = [];
    const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

    // Headers
    const headers = weekDays.map((day) => (
      <div key={day} className="booking-cal-header">{day}</div>
    ));

    // Empty cells before first day
    for (let i = 0; i < firstDayOfMonth; i++) {
      days.push(<div key={`empty-${i}`} className="booking-cal-cell empty"></div>);
    }

    // Days
    for (let d = 1; d <= daysInMonth; d++) {
      const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), d);
      const isSunday = date.getDay() === 0; // 0 is Sunday
      const isPast = date < today;
      const isSelected = selectedDate?.getTime() === date.getTime();
      
      const tooFar = date - today > 90 * 86400000; // api/contact.js refuses beyond 90 days
      const disabled = isSunday || isPast || tooFar;

      days.push(
        <button
          key={d}
          type="button"
          className={`booking-cal-cell day ${disabled ? "disabled" : ""} ${isSelected ? "selected" : ""}`}
          disabled={disabled}
          aria-label={date.toDateString()}
          aria-pressed={isSelected}
          onClick={() => {
            setSelectedDate(date);
            setSelectedTime(null);
            setError("");
          }}
        >
          {d}
        </button>
      );
    }

    return (
      <div className="booking-calendar">
        <div className="booking-cal-controls">
          <button type="button" aria-label="Previous month" onClick={handlePrevMonth}><ChevronLeft size={20} /></button>
          <span>
            {currentMonth.toLocaleString('default', { month: 'long', year: 'numeric' })}
          </span>
          <button type="button" aria-label="Next month" onClick={handleNextMonth}><ChevronRight size={20} /></button>
        </div>
        <div className="booking-cal-grid">
          {headers}
          {days}
        </div>
      </div>
    );
  };

  /* This used to be a 600ms setTimeout and nothing else: the visitor saw
     "Booking Confirmed" and was told a calendar invitation had been sent,
     while their name, email, phone and chosen slot were discarded when the
     tab closed. Every consultation booked this way was lost, and the person
     was left waiting for a call. It now posts to the same endpoint the
     contact and careers forms use. */
  const handleBook = async (e) => {
    e.preventDefault();
    setSending(true);
    setError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formType: "booking",
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          company: formData.company,
          service: formData.service === "Other" ? formData.customService : formData.service,
          message: formData.message,
          bookingDate: formatDate(selectedDate),
          bookingDateIso: isoOf(selectedDate),
          bookingTime: selectedTime,
          leadSource: getLeadSource(),
          _hp: e.target._hp?.value || "",
        }),
      });
      const data = await response.json();

      if (response.status === 409) {
        /* someone took this slot while the form was being filled in */
        setTaken(Array.isArray(data.taken) ? data.taken : [...taken, selectedTime]);
        setSelectedTime(null);
        setStep(1);
        trackEvent("form_error", { form: "consultation_booking", reason: "slot_taken" });
        setError(data.error || "That time was just booked. Please pick another slot.");
        return;
      }
      if (!response.ok) {
        trackEvent("form_error", { form: "consultation_booking", reason: `http_${response.status}` });
        setError(data.error || "We could not confirm that booking. Please try again.");
        return;
      }

      /* a booking only counts as a lead once the server has it */
      trackLead("consultation_booking", { booking_time: selectedTime || undefined });
      setStep(3);
    } catch {
      trackEvent("form_error", { form: "consultation_booking", reason: "network" });
      setError("Network error. Please check your connection and try again.");
    } finally {
      setSending(false);
    }
  };

  const formatDate = (d) => {
    if (!d) return "";
    return d.toLocaleDateString("en-US", { weekday: 'long', month: 'long', day: 'numeric' });
  };

  return (
    <div className="booking-modal-overlay" data-lenis-prevent="true">
      <div className="booking-modal-backdrop" onClick={() => setIsOpen(false)}></div>
      <div className="booking-modal-content" ref={dialogRef} role="dialog" aria-modal="true" aria-label="Book a consultation" tabIndex={-1} style={{ outline: "none" }}>
        <button className="booking-modal-close" aria-label="Close" onClick={() => setIsOpen(false)}>
          <X size={24} />
        </button>

        <div className="booking-modal-inner">
          {/* STEP 1: DATE & TIME */}
          {step === 1 && (
            <div className="booking-step fade-in">
              <div className="booking-header">
                <h2>Book a Consultation</h2>
                <p>Select a date and time for a 1-hour discovery call.</p>
              </div>
              
              <div className="booking-split">
                <div className="booking-left">
                  {renderCalendar()}
                </div>
                <div className="booking-right">
                  <h3>
                    {selectedDate ? formatDate(selectedDate) : "Select a date"}
                    {selectedDate && <span style={{ display: 'block', fontSize: '0.85rem', color: '#a0a09b', marginTop: '0.4rem', fontWeight: 400 }}>Times are shown in IST</span>}
                  </h3>
                  {selectedDate ? (
                    <div className="booking-times" aria-busy={loadingSlots}>
                      {TIME_SLOTS.map((time) => {
                        const isTaken = taken.includes(time);
                        const off = isTaken || loadingSlots || slotPassed(selectedDate, time);
                        return (
                          <button
                            key={time}
                            type="button"
                            className={`booking-time-btn ${selectedTime === time ? "selected" : ""} ${isTaken ? "taken" : ""}`}
                            disabled={off}
                            aria-pressed={selectedTime === time}
                            aria-label={isTaken ? `${time}, already booked` : time}
                            onClick={() => { setSelectedTime(time); setError(""); }}
                          >
                            <span className="booking-time-label">{time}</span>
                            {isTaken && <span className="booking-time-tag">Booked</span>}
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="booking-times-empty">
                      <CalendarIcon size={32} opacity={0.2} />
                      <p>Please select a date on the calendar to see available times.</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="booking-footer">
                {error && <p className="booking-error" role="alert">{error}</p>}
                <button 
                  className="v2-btn v2-btn--filled" 
                  disabled={!selectedDate || !selectedTime || taken.includes(selectedTime)}
                  onClick={() => setStep(2)}
                >
                  Continue →
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: FORM */}
          {step === 2 && (
            <div className="booking-step fade-in">
              <div className="booking-header">
                <button className="booking-back-btn" onClick={() => setStep(1)}>
                  <ChevronLeft size={20} /> Back
                </button>
                <h2>Your Details</h2>
                <div className="booking-selection-summary">
                  <span><CalendarIcon size={16} /> {formatDate(selectedDate)}</span>
                  <span><Clock size={16} /> {selectedTime}</span>
                </div>
              </div>

              <form className="booking-form" onSubmit={handleBook} onFocusCapture={markStarted}>
                {/* honeypot: hidden from people, bots fill it and the server
                    silently discards the submission */}
                <input type="text" name="_hp" tabIndex={-1} autoComplete="off"
                  aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: 1, height: 1 }} />
                <div className="booking-input-group">
                  <label htmlFor="booking-name">Full Name *</label>
                  <input id="booking-name" autoComplete="name" 
                    type="text" 
                    required 
                    placeholder="Rahul Sharma"
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                
                <div className="booking-input-group">
                  <label htmlFor="booking-email">Work Email *</label>
                  <input id="booking-email" autoComplete="email" 
                    type="email" 
                    required 
                    placeholder="rahul@company.com"
                    value={formData.email}
                    onChange={e => setFormData({...formData, email: e.target.value})}
                  />
                </div>

                <div className="booking-input-group">
                  <label htmlFor="booking-phone">Phone Number *</label>
                  <input id="booking-phone" autoComplete="tel" 
                    type="tel" 
                    required 
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={e => setFormData({...formData, phone: e.target.value})}
                  />
                </div>

                <div className="booking-input-group">
                  <label htmlFor="booking-company">Company</label>
                  <input id="booking-company" autoComplete="organization" 
                    type="text" 
                    placeholder="Company Name"
                    value={formData.company}
                    onChange={e => setFormData({...formData, company: e.target.value})}
                  />
                </div>

                <div className="booking-input-group">
                  <label htmlFor="booking-service">Service *</label>
                  <select id="booking-service" 
                    value={formData.service}
                    onChange={e => setFormData({...formData, service: e.target.value})}
                    required
                  >
                    <option value="" disabled>Select a service</option>
                    {FOOTER_ALL_SERVICES.map(s => (
                      <option key={s.label} value={s.label}>{s.label}</option>
                    ))}
                    <option value="Modulerse (custom ERP)">Modulerse (custom ERP)</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                {formData.service === "Other" && (
                  <div className="booking-input-group">
                    <label htmlFor="booking-customService">Please specify the service *</label>
                    <input id="booking-customService" 
                      type="text" 
                      required 
                      placeholder="e.g., Custom Development"
                      value={formData.customService}
                      onChange={e => setFormData({...formData, customService: e.target.value})}
                    />
                  </div>
                )}

                <div className="booking-input-group">
                  <label htmlFor="booking-message">What would you like to discuss?</label>
                  <textarea id="booking-message" 
                    rows={4} 
                    placeholder="Briefly describe your project or challenge..."
                    value={formData.message}
                    onChange={e => setFormData({...formData, message: e.target.value})}
                  ></textarea>
                </div>

                <div className="booking-footer" style={{ marginTop: 32 }}>
                  <button type="submit" disabled={sending} className="v2-btn v2-btn--filled" style={{ width: '100%', justifyContent: 'center' }}>
                    {sending ? "Confirming…" : "Confirm Booking"}
                  </button>
                {error && <p className="booking-error" role="alert">{error}</p>}
                </div>
              </form>
            </div>
          )}

          {/* STEP 3: SUCCESS */}
          {step === 3 && (
            <div className="booking-step booking-success fade-in">
              <div className="booking-success-icon">
                <CheckCircle2 size={64} />
              </div>
              <h2>Booking Confirmed</h2>
              <p>You're all set for <strong>{formatDate(selectedDate)}</strong> at <strong>{selectedTime}</strong>.</p>
              <p className="booking-success-sub">Our team has your booking and will contact you at {formData.email} before the call.</p>
              <button className="booking-done-btn" onClick={() => setIsOpen(false)}>
                Done
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
