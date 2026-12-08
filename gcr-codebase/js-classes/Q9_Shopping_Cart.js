"use strict";

// Q9 – Shopping Cart Total (Classes + RegExp for Coupon)
class Cart {
    constructor() {
        this.items = [];
    }

    addItem(name, price, quantity) {
        const numericPrice = Number(price);
        const numericQuantity = Number(quantity);
        if (!name || !Number.isFinite(numericPrice) || numericPrice < 0 ||
            !Number.isInteger(numericQuantity) || numericQuantity <= 0) {
            throw new TypeError("Provide a name, non-negative price and positive whole-number quantity.");
        }
        this.items.push({ name, price: numericPrice, quantity: numericQuantity });
    }

    getTotal() {
        return this.items.reduce((total, item) => total + item.price * item.quantity, 0);
    }

    applyCoupon(code) {
        // Accept codes such as DISC10, SAVE20. The digits specify the percentage.
        const match = /^([A-Z]+)(\d{1,2})$/.exec(String(code).trim());
        if (!match || !["DISC", "SAVE"].includes(match[1])) {
            throw new Error("Invalid coupon. Use a code such as DISC10 or SAVE20.");
        }
        const percent = Number(match[2]);
        if (percent <= 0 || percent > 100) {
            throw new RangeError("Coupon percentage must be between 1 and 100.");
        }
        return this.getTotal() * (1 - percent / 100);
    }
}

const cart = new Cart();
cart.addItem("Wireless Mouse", 799, 2);
cart.addItem("USB Cable", 199, 3);
cart.addItem("Keyboard", 1499, 1);

console.log("Q9: SHOPPING CART");
cart.items.forEach(item => {
    console.log(`${item.name} | ₹${item.price} x ${item.quantity} = ₹${(item.price * item.quantity).toFixed(2)}`);
});

const total = cart.getTotal();
console.log(`\nCart total: ₹${total.toFixed(2)}`);

for (const coupon of ["DISC10", "SAVE20", "INVALID"]) {
    try {
        const finalTotal = cart.applyCoupon(coupon);
        console.log(`${coupon} applied. Final total: ₹${finalTotal.toFixed(2)}`);
    } catch (error) {
        console.log(`${coupon}: ${error.message}`);
    }
}
