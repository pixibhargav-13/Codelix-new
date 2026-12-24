/* node scripts/hire-rate-test.mjs — the published hire rate strings (src/lib/pricingBands.js) */
import assert from "node:assert/strict";
import { HIRE_RATE, HIRE_HOURLY, HIRE_MONTHLY, HIRE_OFFER, BASE_ESTIMATES, inrBand } from "../src/lib/pricingBands.js";

assert.equal(HIRE_HOURLY, `$${HIRE_RATE.hourly}/hour`);
assert.equal(HIRE_MONTHLY, `$${(HIRE_RATE.hourly * HIRE_RATE.hoursPerMonth).toLocaleString("en-US")}/month`);
assert.equal(HIRE_OFFER.priceSpecification.price, HIRE_RATE.hourly);
assert.equal(HIRE_OFFER.priceSpecification.unitText, "HOUR");
/* rupee line under each dollar band */
assert.equal(inrBand("$1,500 - $5,000"), "About ₹1.4 lakh - ₹4.6 lakh");
assert.equal(inrBand("$500 - $1,500 / mo"), "About ₹46,000 - ₹1.4 lakh / mo");
assert.equal(inrBand("Above $35,000"), "Above ₹32 lakh");
assert.equal(inrBand("Custom Retainer"), "");
assert.equal(inrBand("From $20/hour"), "");
for (const band of Object.values(BASE_ESTIMATES).flat()) assert.ok(!inrBand(band).includes("$"), band);
console.log(`hire-rate-test: all passed (${HIRE_HOURLY}, ${HIRE_MONTHLY})`);
