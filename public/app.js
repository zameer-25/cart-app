const { calculateTotal } = require("../src/cart");

const total = calculateTotal([10, 15], 10);

document.getElementById("result").innerText =
  `Total after 10% off: $${total.toFixed(2)}`;
