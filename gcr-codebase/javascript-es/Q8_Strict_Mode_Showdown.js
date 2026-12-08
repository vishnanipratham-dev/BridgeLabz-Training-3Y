"use strict";

// Q8 – Strict Mode Showdown
console.log("Q8: STRICT MODE SHOWDOWN");

// Run equivalent sloppy-mode code in an isolated Function constructor.
// Function-created code is non-strict unless it contains a "use strict" directive.
const sloppyDemo = Function(`
    function demo(a, a) {
        total = 10;       // Creates/updates a global in sloppy mode (not recommended).
        delete total;     // Returns false for this non-configurable global binding.
        return { a, totalAfterDelete: typeof total };
    }
    return demo(5, 10);
`);

console.log("Without strict mode:", sloppyDemo());

// Strict-mode duplicate parameters are a SyntaxError, so compile and catch it
// separately rather than preventing the rest of this file from running.
try {
    Function('"use strict"; function demo(a, a) { return a; } return demo(5, 10);');
} catch (error) {
    console.log("Strict duplicate-parameter error:", error.name + ": " + error.message);
}

// Strict-mode assignment to an undeclared variable and deleting an identifier
// are also errors. Demonstrate each in isolated strict functions.
try {
    Function('"use strict"; totalStrict = 10;')();
} catch (error) {
    console.log("Strict undeclared-variable error:", error.name + ": " + error.message);
}

try {
    Function('"use strict"; let total = 10; delete total;')();
} catch (error) {
    console.log("Strict delete-identifier error:", error.name + ": " + error.message);
}

// Correct ES6 version: unique parameters, explicit declarations, no deleting identifiers.
function demoFixed(firstValue, secondValue) {
    const total = firstValue + secondValue;
    return { firstValue, secondValue, total };
}
console.log("Correct ES6 version:", demoFixed(5, 10));
