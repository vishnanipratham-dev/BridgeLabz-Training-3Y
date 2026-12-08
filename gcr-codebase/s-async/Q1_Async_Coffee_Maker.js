"use strict";

// Q1: Each step returns a Promise and takes a random 1–2 seconds.
function waitForStep(message) {
    return new Promise((resolve, reject) => {
        const delay = 1000 + Math.floor(Math.random() * 1001);
        setTimeout(() => {
            // Small chance of failure to demonstrate .catch().
            if (Math.random() < 0.15) {
                reject(new Error(`${message} failed.`));
            } else {
                console.log(message);
                resolve();
            }
        }, delay);
    });
}

console.log("Q1: ASYNC COFFEE MAKER");

waitForStep("Step 1: Water boiled")
    .then(() => waitForStep("Step 2: Coffee brewed"))
    .then(() => waitForStep("Step 3: Coffee poured into a cup"))
    .then(() => console.log("Coffee ready for the team!"))
    .catch(error => console.log("Coffee process error:", error.message));
