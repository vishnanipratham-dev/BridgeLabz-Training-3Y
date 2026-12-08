"use strict";

// Q1 – E-Commerce Product Manager (Classes + Objects)
class Product {
    constructor(id, name, price, category) {
        this.id = id;
        this.name = name;
        this.price = Number(price);
        this.category = category;
        if (!Number.isFinite(this.price) || this.price < 0) {
            throw new TypeError("Product price must be a valid non-negative number.");
        }
    }

    applyDiscount(percent = 10) {
        if (!Number.isFinite(percent) || percent < 0 || percent > 100) {
            throw new RangeError("Discount must be between 0 and 100.");
        }
        this.price = this.price * (1 - percent / 100);
        return this.price;
    }

    getDetails() {
        return `ID: ${this.id} | ${this.name} | Category: ${this.category} | Price: ₹${this.price.toFixed(2)}`;
    }
}

const products = [
    new Product(101, "Keyboard", 1500, "Electronics"),
    new Product(102, "Notebook", 120, "Stationery"),
    new Product(103, "Headphones", 2400, "Electronics"),
    new Product(104, "Water Bottle", 650, "Accessories")
];

console.log("Q1: E-COMMERCE PRODUCT MANAGER");
products[0].applyDiscount(10);
products.forEach(product => console.log(product.getDetails()));

console.log("\nProducts with price greater than ₹1000:");
const premiumProducts = products.filter(product => product.price > 1000);
premiumProducts.forEach(product => console.log(product.getDetails()));
