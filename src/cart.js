function calculateTotal(prices, discount = 0) {
  const total = prices.reduce((sum, price) => sum + price, 0);
  return total - (total * discount) / 100;
}

module.exports = { calculateTotal };
