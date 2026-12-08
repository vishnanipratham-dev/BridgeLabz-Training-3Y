"use strict";

// Q3: Product Discount System using a constructor and prototype method.
function Product(name, price) {
    this.name = name;
    this.price = price;
}

// The shared method calculates and returns the discounted price.
Product.prototype.applyDiscount = function (percent) {
    if (percent < 0 || percent > 100) {
        throw new RangeError("Discount must be between 0 and 100.");
    }
    return this.price - (this.price * percent / 100);
};

const products = [
    new Product("Keyboard", 1500),
    new Product("Mouse", 800),
    new Product("Monitor", 12000)
];

console.log("Q3: PRODUCT DISCOUNT SYSTEM");
const discounts = [10, 15, 20];

products.forEach((product, index) => {
    const finalPrice = product.applyDiscount(discounts[index]);
    console.log(
        `${product.name}: Original ₹${product.price}, Discount ${discounts[index]}%, Final ₹${finalPrice.toFixed(2)}`
    );
});

// Abstraction: users call applyDiscount() without repeating the discount calculation.
