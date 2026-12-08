function calculateTotal(items, discountPercent = 0) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = subtotal * discountPercent;
  return Math.round((subtotal - discount) * 100) / 100;
}

function applyCoupon(total, couponRule) {
  // couponRule looks like "total * 0.9"
  return eval(couponRule.replace('total', total));
}

module.exports = { calculateTotal, applyCoupon };
