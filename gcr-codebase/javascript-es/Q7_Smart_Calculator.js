"use strict";

// Q7 – Smart Calculator
const operations = ["add", "divide", "power", "root", "subtract"];
const num1 = 25;
const num2 = 0;

class InvalidOperationError extends Error {
    constructor(operation) {
        super(`Operation "${operation}" is not recognized.`);
        this.name = "InvalidOperationError";
    }
}

function calculate(operation, first, second) {
    switch (operation) {
        case "add":
            return first + second;
        case "divide":
            if (second === 0) throw new RangeError("Cannot divide by zero.");
            return first / second;
        case "power":
            return first ** second;
        case "root":
            if (first < 0) throw new RangeError("Cannot calculate the real square root of a negative number.");
            return Math.sqrt(first);
        case "subtract":
            return first - second;
        default:
            throw new InvalidOperationError(operation);
    }
}

console.log("Q7: SMART CALCULATOR");
for (const operation of operations) {
    try {
        const result = calculate(operation, num1, num2);
        console.log(`${operation.toUpperCase()}: ${result}`);
    } catch (error) {
        console.log(`${operation.toUpperCase()} ERROR: ${error.name}: ${error.message}`);
    }
}

// Extra error demonstrations for the required negative-root and invalid-operation cases.
for (const [operation, first, second] of [
    ["root", -9, 0],
    ["multiply", 25, 0]
]) {
    try {
        console.log(`${operation}: ${calculate(operation, first, second)}`);
    } catch (error) {
        console.log(`${operation.toUpperCase()} ERROR: ${error.name}: ${error.message}`);
    }
}

console.log("\nSummary: all supported operations were attempted; invalid cases were caught.");
