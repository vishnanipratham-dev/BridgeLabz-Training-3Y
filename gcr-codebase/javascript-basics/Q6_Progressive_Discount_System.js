// Q6. Progressive Discount System

// Test purchase amount (change this value to test other discount slabs)
const totalPurchase = 6500;

let discountPercentage = 0;

// Check the highest discount slab first
if (totalPurchase >= 10000) {
    discountPercentage = 25;
} else if (totalPurchase >= 5000) {
    discountPercentage = 15;
} else if (totalPurchase >= 2000) {
    discountPercentage = 5;
}

// Calculate discount and final price
const discountAmount = totalPurchase * (discountPercentage / 100);
const finalPrice = Math.round(totalPurchase - discountAmount);

// Display the bill
console.log(`Original Total: Rs. ${totalPurchase}`);
console.log(`Discount: ${discountPercentage}%`);
console.log(`Final Price: Rs. ${finalPrice}`);
