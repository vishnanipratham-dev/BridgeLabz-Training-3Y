"use strict";

// Q9: Predicted output order:
// Script start
// Script end
// Promise callback
// Timeout callback

console.log("Q9: EVENT LOOP DEBUGGING");
console.log("Script start");

setTimeout(() => {
    console.log("Timeout callback");
}, 0);

Promise.resolve().then(() => {
    console.log("Promise callback");
});

console.log("Script end");

// Explanation:
// The two direct console.log() calls run synchronously first.
// Promise.then() adds a microtask. setTimeout() schedules a timer callback.
// When synchronous code finishes, the microtask queue is processed before
// the timer macrotask, so the Promise callback appears before Timeout callback.
