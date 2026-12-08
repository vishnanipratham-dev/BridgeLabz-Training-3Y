"use strict";
// Add a simple myMap() method to all arrays.
Array.prototype.myMap = function (callback) {
    if (typeof callback !== "function") {
        throw new TypeError("myMap expects a callback function.");
    }

    const result = [];
    for (let index = 0; index < this.length; index++) {
        result.push(callback(this[index], index, this));
    }
    return result;
};

const numbers = [1, 2, 3];
console.log("Q8: CUSTOM myMap()");
console.log("Original:", numbers);
console.log("Doubled:", numbers.myMap(number => number * 2));
console.log("Number plus index:", numbers.myMap((number, index) => number + index));
