function calculateTotal(items, discountPercent = 0) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = subtotal * (discountPercent / 100);
  return Math.round((subtotal - discount) * 100) / 100;
}

function applyCoupon(total, couponRule) {
  const value = Number(couponRule && couponRule.value);
  if (!Number.isFinite(value) || value < 0) throw new Error('Invalid coupon');
  let result;
  if (couponRule.type === 'percent') result = total * (1 - value / 100);
  else if (couponRule.type === 'fixed') result = total - value;
  else throw new Error('Unknown coupon type');
  return Math.max(0, Math.round(result * 100) / 100);
}

module.exports = { calculateTotal, applyCoupon };
