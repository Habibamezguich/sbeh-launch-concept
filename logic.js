/* The launch budget, as simple arithmetic. No page code here, so the tests can run it alone. */
(function (root) {
  function forecast({ budget, click, rate, basket, margin }) {
    if (![budget, click, rate, basket, margin].every((n) => Number.isFinite(n) && n > 0)) return null;
    const visits = budget / click, orders = visits * (rate / 100), perOrder = budget / orders, keep = basket * (margin / 100);
    /* The order rate at which the margin of one order pays for the clicks that brought it. */
    return { visits, orders, perOrder, keep, pays: keep >= perOrder, breakEven: (click / keep) * 100 };
  }
  if (typeof module !== "undefined") module.exports = { forecast }; else root.Launch = { forecast };
})(globalThis);
