const test = require('node:test');
const assert = require('node:assert');
const { calculateTotal } = require('../src/cart');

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
