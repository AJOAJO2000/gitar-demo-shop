const test = require('node:test');
const assert = require('node:assert');
const { calculateTotal, applyCoupon } = require('../src/cart');

const items = [
  { name: 'Mug', price: 20, quantity: 2 },
  { name: 'Sticker', price: 10, quantity: 1 },
];

test('adds up the items', () => {
  assert.strictEqual(calculateTotal(items), 50);
});

test('applies a 10 percent discount', () => {
  assert.strictEqual(calculateTotal(items, 10), 45);
});

test('applies a percentage coupon', () => {
  assert.strictEqual(applyCoupon(50, { type: 'percent', value: 10 }), 45);
});

test('applies a fixed coupon and rounds to cents', () => {
  assert.strictEqual(applyCoupon(50, { type: 'fixed', value: 5.555 }), 44.45);
});

test('does not return a negative total for a coupon', () => {
  assert.strictEqual(applyCoupon(10, { type: 'fixed', value: 15 }), 0);
});

test('rejects invalid and unknown coupon rules', () => {
  assert.throws(() => applyCoupon(50, { type: 'percent', value: -1 }), /Invalid coupon/);
  assert.throws(() => applyCoupon(50, { type: 'unknown', value: 1 }), /Unknown coupon type/);
});
