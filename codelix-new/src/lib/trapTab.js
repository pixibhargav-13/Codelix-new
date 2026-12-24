/* Keeps Tab inside an open popup or drawer: from the last control it wraps to
   the first, and the other way round with Shift. Call from a keydown handler. */
export function trapTab(e, box) {
  if (e.key !== "Tab" || !box) return;
  const stops = [...box.querySelectorAll("a[href], button:not(:disabled), input, select, textarea")].filter(
    (el) => el.tabIndex >= 0 && el.offsetParent !== null && getComputedStyle(el).visibility !== "hidden"
  );
  if (!stops.length) return;
  const first = stops[0], last = stops[stops.length - 1], at = document.activeElement;
  if (!box.contains(at) || at === (e.shiftKey ? first : last) || (e.shiftKey && at === box)) {
    e.preventDefault();
    (e.shiftKey ? last : first).focus();
  }
}
