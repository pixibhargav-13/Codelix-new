import React, { useState } from "react";
import { Check, Mail, RotateCcw } from "lucide-react";
import "./ServiceSample.css";

/* Working samples on two service pages. All figures and names are made up and
   the page says so; totals are calculated from the branches, so they agree. */

const MONTHS = ["July", "August", "September", "October", "November", "December"];
const BRANCHES = {
  Ahmedabad: { sales: [42, 45, 44, 51, 58, 54], overdue: 6, why: "A new dealer started ordering in October." },
  Rajkot: { sales: [28, 27, 31, 33, 36, 39], overdue: 4, why: "Repeat orders have grown every month since August." },
  Surat: { sales: [35, 33, 30, 27, 24, 21], overdue: 11, why: "Two large customers stopped ordering, and they still owe you money." },
};
const NAMES = Object.keys(BRANCHES);
const add = (list) => list.reduce((a, b) => a + b, 0);
const ALL = {
  sales: MONTHS.map((_, i) => add(NAMES.map((n) => BRANCHES[n].sales[i]))),
  overdue: add(NAMES.map((n) => BRANCHES[n].overdue)),
  why: "The total looks healthy, but one branch is falling. Click Surat to see it.",
};
const rupees = (lakh) => (lakh >= 100 ? `₹${(lakh / 100).toFixed(2)} crore` : `₹${lakh} lakh`);
const growth = ({ sales }) => Math.round((sales.at(-1) / sales[0] - 1) * 100);

export function SampleDashboard() {
  const [branch, setBranch] = useState("All branches");
  const [month, setMonth] = useState(MONTHS.length - 1);
  const data = BRANCHES[branch] || ALL;
  const change = growth(data);
  const top = Math.max(...data.sales);

  return (
    <section className="v2-section smp" id="sample">
      <p className="v2-label is-in">Try A Sample</p>
      <h2 className="v2-heading is-in">Total sales are up. So what is wrong?</h2>
      <p className="v2-lede is-in">Click a branch. A good dashboard shows the problem that the total hides.</p>

      <div className="smp-panel">
        <div className="smp-tabs" role="group" aria-label="Choose a branch">
          {["All branches", ...NAMES].map((n) => (
            <button type="button" key={n} aria-pressed={branch === n} onClick={() => setBranch(n)}>{n}</button>
          ))}
        </div>

        <dl className="smp-tiles">
          <div><dt>Sales in {MONTHS[month]}</dt><dd>{rupees(data.sales[month])}</dd></div>
          <div className={change < 0 ? "is-bad" : "is-good"}><dt>December against July</dt><dd>{change < 0 ? "Down" : "Up"} {Math.abs(change)}%</dd></div>
          <div><dt>Overdue payments</dt><dd>{rupees(data.overdue)}</dd></div>
        </dl>

        <div className="smp-chart" role="group" aria-label={`Monthly sales, ${branch}`}>
          {data.sales.map((v, i) => (
            <button
              type="button" key={MONTHS[i]} aria-pressed={month === i} aria-label={`${MONTHS[i]}: ${rupees(v)}`}
              onClick={() => setMonth(i)} onMouseEnter={() => setMonth(i)} onFocus={() => setMonth(i)}
            >
              <span className="smp-bar"><i style={{ height: `${(v / top) * 100}%` }} /></span>
              <span className="smp-month">{MONTHS[i].slice(0, 3)}</span>
            </button>
          ))}
        </div>

        <p className="smp-why" aria-live="polite"><b>{branch}:</b> {data.why}</p>
      </div>
      <p className="smp-note">Sample data. Yours would come from Tally, your ERP, CRM or Excel.</p>
    </section>
  );
}

const ORDER = { qty: 200, stock: 260, rate: 48 };
const VALUE = `₹${(ORDER.qty * ORDER.rate).toLocaleString("en-IN")}`;
const STEPS = [
  { title: "Read the email", body: `${ORDER.qty} brass bushes, needed by Friday.` },
  { title: "Checked the stock", body: `${ORDER.stock} are available.` },
  { title: "Found the last price", body: `₹${ORDER.rate} each, so ${VALUE} in total.` },
  { title: "Wrote a reply", body: "It is ready, but not sent." },
];
const RESULTS = {
  sent: { title: "Done", body: `Reply sent, order created and ${ORDER.qty} pieces reserved. ${ORDER.stock - ORDER.qty} are left in stock.` },
  stopped: { title: "Nothing was sent", body: "The agent gives the email and its notes to your sales team." },
};

export function SampleAgent() {
  const [choice, setChoice] = useState(null);
  const result = RESULTS[choice];

  return (
    <section className="v2-section smp" id="sample">
      <p className="v2-label is-in">Try A Sample</p>
      <h2 className="v2-heading is-in">The agent does the work. You decide.</h2>
      <p className="v2-lede is-in">A customer emails an order. See what the agent does, then choose.</p>

      <div className="smp-panel smp-agent">
        <div>
          <p className="smp-k"><Mail size={15} aria-hidden="true" /> New email from Mehta Traders</p>
          <blockquote>Hi, can you send {ORDER.qty} brass bushes by Friday? Same price as last time.</blockquote>
          <ol className="smp-steps">
            {STEPS.map((s) => (
              <li key={s.title}><Check size={15} aria-hidden="true" /><div><h3>{s.title}</h3><p>{s.body}</p></div></li>
            ))}
          </ol>
        </div>

        <div className="smp-draft">
          <p className="smp-k">Reply written by the agent</p>
          <p>Hello, yes, we can send {ORDER.qty} brass bushes by Friday at ₹{ORDER.rate} each. The total is {VALUE} plus GST. Thank you for your order.</p>
          <div className="smp-actions" aria-live="polite">
            {result ? (
              <>
                <h3>{result.title}</h3>
                <p>{result.body}</p>
                <button type="button" className="smp-again" onClick={() => setChoice(null)}><RotateCcw size={14} aria-hidden="true" /> Try again</button>
              </>
            ) : (
              <>
                <h3>Waiting for you</h3>
                <button type="button" className="smp-yes" onClick={() => setChoice("sent")}>Approve and send</button>
                <button type="button" onClick={() => setChoice("stopped")}>Don&apos;t send</button>
              </>
            )}
          </div>
        </div>
      </div>
      <p className="smp-note">An example with sample data. No real email is sent.</p>
    </section>
  );
}
