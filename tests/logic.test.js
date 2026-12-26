const test = require("node:test"), assert = require("node:assert/strict");
const { forecast } = require("../logic.js");
const base = { budget: 3000, click: 0.5, rate: 2, basket: 40, margin: 50 };

test("budget becomes visits, orders and a cost per order", () => {
  const r = forecast(base);
  assert.equal(r.visits, 6000);
  assert.equal(r.orders, 120);
  assert.equal(r.perOrder, 25);
  assert.equal(r.pays, false);
});
test("the break-even rate is exactly where an order pays for itself", () => {
  const { breakEven } = forecast(base), r = forecast({ ...base, rate: breakEven });
  assert.equal(breakEven, 2.5);
  assert.equal(r.perOrder, r.keep);
  assert.equal(r.pays, true);
});
test("a bigger budget does not change the cost per order", () => assert.equal(forecast({ ...base, budget: 9000 }).perOrder, 25));
test("empty or zero values give no forecast", () => {
  assert.equal(forecast({ ...base, click: 0 }), null);
  assert.equal(forecast({ ...base, rate: NaN }), null);
});
