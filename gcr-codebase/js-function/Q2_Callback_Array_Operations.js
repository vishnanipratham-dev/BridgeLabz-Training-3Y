"use strict";
// applyOperation() takes an array and a callback function.
function applyOperation(numbers, operation) {
    const result = [];
    for (let index = 0; index < numbers.length; index++) {
        result.push(operation(numbers[index]));
    }
    return result;
}

const numbers = [1, 2, 3, 4];
const doubled = applyOperation(numbers, number => number * 2);
const squared = applyOperation(numbers, number => number * number);

console.log("Q2: CALLBACK ARRAY OPERATIONS");
console.log("Original:", numbers);
console.log("Doubled:", doubled);
console.log("Squared:", squared);
