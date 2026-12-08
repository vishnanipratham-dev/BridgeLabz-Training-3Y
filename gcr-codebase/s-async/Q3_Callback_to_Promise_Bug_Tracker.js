"use strict";

// Q3: Original callback-style function:
// function fetchBugs(callback) {
//     setTimeout(() => callback(["UI glitch", "API timeout", "Login failure"]), 1000);
// }

// Promise-based version. The boolean controls a simulated API failure.
function getBugs() {
    return new Promise((resolve, reject) => {
        const simulateFailure = Math.random() < 0.3;

        setTimeout(() => {
            if (simulateFailure) {
                reject(new Error("Bug tracking API failed."));
            } else {
                resolve(["UI glitch", "API timeout", "Login failure"]);
            }
        }, 1000);
    });
}

console.log("Q3: BUG TRACKER");
getBugs()
    .then(bugs => {
        console.log("Bugs received:");
        console.table(bugs);
    })
    .catch(error => {
        console.log("Could not fetch bugs:", error.message);
    });
