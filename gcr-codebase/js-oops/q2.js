"use strict";

// Q2: Online Food Ordering using map(), reduce() and error handling.
const menu = [
    { name: "Burger", price: 120 },
    { name: "Pizza", price: 250 },
    { name: "Juice", price: 60 }
];

function calculateBill(orderItems) {
    // Find an item for every ordered name. An unknown item is an error.
    const orderedItems = orderItems.map(itemName => {
        const menuItem = menu.find(item => item.name.toLowerCase() === itemName.toLowerCase());
        if (!menuItem) {
            throw new Error(`"${itemName}" is not available on the menu.`);
        }
        return menuItem;
    });

    const priceList = orderedItems.map(item => item.price);
    const total = priceList.reduce((sum, price) => sum + price, 0);

    console.log("Ordered items:", orderedItems.map(item => item.name));
    console.log("Price list:", priceList);
    console.log(`Total bill: ₹${total}`);
}

console.log("Q2: ONLINE FOOD ORDERING");
try {
    calculateBill(["Burger", "Pizza", "Juice"]);
    calculateBill(["Burger", "Pasta"]); // Demonstrates invalid item error.
} catch (error) {
    console.log("Unable to calculate bill:", error.message);
}
