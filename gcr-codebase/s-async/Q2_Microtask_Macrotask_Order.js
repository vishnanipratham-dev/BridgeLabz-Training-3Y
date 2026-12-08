"use strict";

// Q2: Synchronous code runs first.
// Promise.then() schedules a microtask.
// setTimeout() schedules a macrotask (timer task).
console.log("Q2: TASK SCHEDULER");
console.log("Start");

setTimeout(() => {
    console.log("setTimeout callback (macrotask)");
}, 0);

Promise.resolve().then(() => {
    console.log("Promise callback (microtask)");
});

console.log("Synchronous log");
console.log("End");

// Expected order:
// Start
// Synchronous log
// End
// Promise callback (microtask)
// setTimeout callback (macrotask)
//
// After the current synchronous script finishes, JavaScript empties the
// microtask queue before moving to the next macrotask.
