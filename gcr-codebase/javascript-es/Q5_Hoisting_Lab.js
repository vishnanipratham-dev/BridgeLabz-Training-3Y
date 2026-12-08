"use strict";

// Q5 – Hoisting Lab: The Sequence Trap
console.log("Q5: HOISTING LAB");

// `var score` is hoisted and initialized to undefined, so the first log is undefined.
// Function declarations are hoisted with their function body, so announce() can run.
console.log("score before assignment:", score);
announce();

var score = 50;
function announce() {
    console.log("Game started");
}

// `let status` is hoisted but remains uninitialized in the temporal dead zone
// until its declaration executes. Calling startGame before initialization throws.
try {
    startGame();
} catch (error) {
    console.log("Expected let/TDZ error:", error.name + ": " + error.message);
}

let status = "ready";
startGame();

function startGame() {
    console.log("Game status:", status);
}

// Arrow-function comparison: a const arrow function is not callable before
// its initialization; the binding is in the temporal dead zone.
const announceArrow = () => console.log("Game started (arrow function)");
announceArrow();

const startGameArrow = () => console.log("Arrow game status:", status);
startGameArrow();

// Correct order: initialize variables before calling functions that read them.
