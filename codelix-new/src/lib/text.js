/* Service and industry names inside a sentence.

   Templates used to lowercase the whole title ("What erp & crm development
   involves.", "Already shipped in b2b saas.") and put "a" in front of every
   name ("a AI developer"). Those sentences are what search and AI answers
   quote, so: ordinary words go lowercase, acronyms and mixed-case brands
   (ERP, CRM, AI, API, UX, B2B, SaaS, FinTech) keep their casing, and the
   article follows the sound ("an AI", "an ERP", "a SaaS", "a MERN"). */

// a word keeps its casing when it is an acronym or has a capital after the first letter
const keepsCase = (part) => /[A-Z].*[A-Z0-9]|^[a-z]+[A-Z]|\d/.test(part.slice(0)) && part.length > 1;

export function inlineName(title) {
  return String(title)
    .split(/(\s+|[-/])/)
    .map((part) => (/^\s+$|^[-/]$/.test(part) || keepsCase(part) ? part : part.toLowerCase()))
    .join("");
}

/* Acronyms said letter by letter take "an" when the first letter's name starts
   with a vowel sound (A, E, F, H, I, L, M, N, O, R, S, X). Acronyms said as a
   word (MERN, SaaS) follow the word. */
const SAID_AS_WORD = new Set(["MERN", "SAAS", "NATO"]);
export function withArticle(phrase) {
  const first = String(phrase).trim().split(/[\s/-]/)[0];
  const upper = first.toUpperCase();
  const acronym = first.length > 1 && first === upper && /[A-Z]/.test(first) && !SAID_AS_WORD.has(upper);
  const an = acronym ? /^[AEFHILMNORSX]/.test(first) : /^[aeio]/i.test(first) || /^i[A-Z]/.test(first);
  return `${an ? "an" : "a"} ${phrase}`;
}

export const capitalize = (s) => String(s).charAt(0).toUpperCase() + String(s).slice(1);
