const assert = require("node:assert/strict");
const {trace} = require("./optics");
assert.equal(trace(18).width, 0);
assert.ok(trace(14).height < 0);
assert.ok(trace(22).height > 0);
assert.equal(trace(16).width, 1);
assert.throws(() => trace(0), RangeError);
console.log("Five optical geometry checks passed.");
