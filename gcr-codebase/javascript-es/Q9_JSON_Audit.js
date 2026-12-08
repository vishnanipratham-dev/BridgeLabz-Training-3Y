"use strict";

// Q9 – JSON Audit
const rawData = [
    '{"user":"Alex","age":25}',
    '{"id":2}',
    '{invalid}',
    '{"user":"Mina","age":"22"}'
];

const cleanData = [];
const errors = [];
const under18Users = [];

console.log("Q9: JSON AUDIT");

for (let index = 0; index < rawData.length; index++) {
    const lineNumber = index + 1;
    try {
        const parsed = JSON.parse(rawData[index]);

        if (parsed.user === undefined || parsed.age === undefined) {
            throw new Error("Missing required key: user or age.");
        }

        const age = Number(parsed.age);
        if (!Number.isFinite(age) || age < 0) {
            throw new TypeError("Age must be a valid non-negative number.");
        }

        const cleanRecord = { user: String(parsed.user), age };
        cleanData.push(cleanRecord);

        if (age < 18) {
            under18Users.push(cleanRecord);
        }
        console.log(`Line ${lineNumber}: valid JSON record for ${cleanRecord.user}`);
    } catch (error) {
        errors.push({ line: lineNumber, message: error.message });
        console.log(`Line ${lineNumber}: ERROR - ${error.message}`);
    }
}

console.log("\n--- AUDIT REPORT ---");
console.log("Clean data:", cleanData);
console.log("Errors:", errors);
console.log("Users under 18:", under18Users);
console.log(`Valid records: ${cleanData.length}`);
console.log(`Invalid records: ${errors.length}`);

// Debugger task: place a breakpoint on JSON.parse and watch lineNumber,
// parsed, cleanData and errors. When parsing throws, execution jumps to catch.
