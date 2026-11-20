// Q8. Dynamic Discount Evaluator
const cart = [
    { item: "Laptop", category: "electronics", price: 45000 },
    { item: "Shoes", category: "fashion", price: 2500 },
    { item: "Book", category: "education", price: 600 }
];

// Calculate original cart total using reduce().
const originalTotal = cart.reduce(function(total, product) {
    return total + product.price;
}, 0);

const discountedPrices = [];

// Apply the discount for each product category.
for (let i = 0; i < cart.length; i++) {
    let discountRate = 0;

    if (cart[i].category === "electronics") {
        discountRate = 10;
    } else if (cart[i].category === "fashion") {
        discountRate = 5;
    }

    const discountAmount = cart[i].price * (discountRate / 100);
    const finalItemPrice = cart[i].price - discountAmount;
    discountedPrices.push(finalItemPrice);

    console.log(`${cart[i].item}: ${discountRate}% discount, final price Rs. ${finalItemPrice}`);
}

// Add discounted item prices using reduce().
let finalTotal = discountedPrices.reduce(function(total, price) {
    return total + price;
}, 0);

// Extra discount applies when the original cart total is above Rs. 50,000.
if (originalTotal > 50000) {
    finalTotal = finalTotal - (finalTotal * 0.05);
    console.log("Extra 5% overall discount applied.");
} else {
    console.log("Extra 5% overall discount not applicable.");
}

console.log(`Original Cart Total: Rs. ${originalTotal.toFixed(2)}`);
console.log(`Final Cart Total: Rs. ${finalTotal.toFixed(2)}`);
