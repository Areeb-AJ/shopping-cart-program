let cart = [
  { name: "Apple", price: 30, quantity: 40 },
  { name: "Mango", price: 20, quantity: 30 },
  { name: "Guava", price: 10, quantity: 20 }
];

let finalTotal = 0;

for (let item of cart) {
  let total = item.price * item.quantity;
  finalTotal += total;
}

console.log(`Combined total for all items: ${finalTotal}`);
