/* node scripts/hire-rate-test.mjs — the published hire rate strings (src/lib/pricingBands.js) */
import assert from "node:assert/strict";
import { HIRE_RATE, HIRE_HOURLY, HIRE_MONTHLY, HIRE_OFFER } from "../src/lib/pricingBands.js";

assert.equal(HIRE_HOURLY, `$${HIRE_RATE.hourly}/hour`);
assert.equal(HIRE_MONTHLY, `$${(HIRE_RATE.hourly * HIRE_RATE.hoursPerMonth).toLocaleString("en-US")}/month`);
assert.equal(HIRE_OFFER.priceSpecification.price, HIRE_RATE.hourly);
assert.equal(HIRE_OFFER.priceSpecification.unitText, "HOUR");
console.log(`hire-rate-test: all passed (${HIRE_HOURLY}, ${HIRE_MONTHLY})`);
