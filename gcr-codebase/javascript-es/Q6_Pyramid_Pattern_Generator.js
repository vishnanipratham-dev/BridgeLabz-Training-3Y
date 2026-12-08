"use strict";

// Q6 – Pyramid Pattern Generator
// Optional user input: `node Q6_Pyramid_Pattern_Generator.js 7`
// If no valid positive integer is supplied, use the default height of 5.
const suppliedHeight = Number(process.argv[2]);
const height = Number.isInteger(suppliedHeight) && suppliedHeight > 0 ? suppliedHeight : 5;

console.log(`Q6: PYRAMID PATTERN (height = ${height})`);
for (let row = 1; row <= height; row++) {
    let line = "";
    for (let column = 1; column <= row; column++) {
        line += "* ";
    }
    console.log(line.trimEnd());
}

// var vs let observation:
// `var` is function-scoped, while `let` is block-scoped. In this loop the
// visible pattern is the same, but a var loop variable remains available
// outside the loop; a let loop variable does not.
console.log("\n--- var loop demonstration ---");
for (var varRow = 1; varRow <= 2; varRow++) {
    console.log(`varRow inside loop: ${varRow}`);
}
console.log("varRow after loop:", varRow);

// Uncommenting the following undeclared assignment in strict mode causes ReferenceError:
// undeclaredLoopVariable = 1;

// Debugger task: set breakpoints on both `for` statements and watch row,
// column, line, varRow and height. Step through each iteration to observe reuse.
