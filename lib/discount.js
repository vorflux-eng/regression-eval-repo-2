// Price helpers for the checkout flow.
function applyDiscount(price, percent) {
  return price - (price * percent) / 100;
}

function averagePrice(items) {
  const total = items.reduce((sum, item) => sum + item.price, 0);
  return total / items.length;
}

module.exports = { applyDiscount, averagePrice };
