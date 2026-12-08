"use strict";

// Q6: E-Commerce Inventory System using filter(), sort() and reduce().
const products = [
    { id: 1, name: "Keyboard", category: "Electronics", price: 1500, stock: 4 },
    { id: 2, name: "Notebook", category: "Stationery", price: 80, stock: 40 },
    { id: 3, name: "Mouse", category: "Electronics", price: 700, stock: 3 },
    { id: 4, name: "Pen", category: "Stationery", price: 20, stock: 100 },
    { id: 5, name: "Chair", category: "Furniture", price: 2500, stock: 6 }
];

function getLowStockProducts(productList) {
    return productList.filter(product => product.stock < 5);
}

function sortProductsByPrice(productList) {
    // Copy first so the original array order is not changed.
    return [...productList].sort((first, second) => first.price - second.price);
}

function calculateTotalInventoryValue(productList) {
    return productList.reduce((total, product) => total + product.price * product.stock, 0);
}

function groupByCategory(productList) {
    return productList.reduce((groups, product) => {
        if (!groups[product.category]) {
            groups[product.category] = [];
        }
        groups[product.category].push(product);
        return groups;
    }, {});
}

console.log("Q6: E-COMMERCE INVENTORY SYSTEM");
console.log("Low stock products:", getLowStockProducts(products));
console.log("Products sorted by price:", sortProductsByPrice(products));
console.log("Total inventory value: ₹", calculateTotalInventoryValue(products));
console.log("Products grouped by category:", groupByCategory(products));
