"use strict";

// Q1 – Dynamic Data Parser
const apiData = ["25", "true", "false", "NaN", "                     ", "100px", "3.14", null, undefined];

const validNumbers = [];
const invalidNumbers = [];

console.log("Q1: DYNAMIC DATA PARSER");
for (let index = 0; index < apiData.length; index++) {
    const value = apiData[index];
    const numericValue = Number(value);
    const booleanValue = Boolean(value);
    const stringValue = String(value);

    console.log(`\nItem ${index + 1}`);
    console.log(`Original: ${String(value)}`);
    console.log(`Number: ${numericValue}`);
    console.log(`Boolean: ${booleanValue}`);
    console.log(`String: "${stringValue}"`);

    // Number(" ") and Number(null) are 0; undefined and "NaN" become NaN.
    // The assignment explicitly treats whitespace-only strings as invalid.
    const isWhitespaceOnly = typeof value === "string" && value.trim() === "";
    const isInvalid = Number.isNaN(numericValue) || isWhitespaceOnly;

    if (isInvalid) {
        invalidNumbers.push(value);
        console.log("Status: INVALID numeric input");
    } else {
        validNumbers.push(numericValue);
        console.log("Status: VALID numeric input");
    }
}

console.log("\n--- FINAL REPORT ---");
console.log("Valid numeric values:", validNumbers);
console.log("Invalid values:", invalidNumbers);
console.log(`Valid count: ${validNumbers.length}`);
console.log(`Invalid count: ${invalidNumbers.length}`);
