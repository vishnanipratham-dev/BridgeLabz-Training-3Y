"use strict";

// Q10 – Nested Hoisting and Closures
function outer() {
    // `count` is hoisted within outer() and initialized to undefined here.
    console.log("outer count before assignment:", count);
    var count = 5;

    function inner() {
        // This `var count` belongs to inner's own function scope and is hoisted.
        // It shadows outer's count, so this log prints undefined.
        console.log("inner count before assignment:", count);
        var count = 10;
        console.log("inner count after assignment:", count);
    }

    inner();
    console.log("outer count after inner():", count);
}

console.log("Q10: NESTED HOISTING");
outer();

// Arrow function version. The arrow does not create its own `this` or `arguments`,
// but `var count` declared inside its body is still local to that function body
// and is hoisted. Therefore, it also shadows the outer count in this example.
function outerWithArrow() {
    var count = 5;
    const inner = () => {
        console.log("arrow inner count before assignment:", count); // undefined
        var count = 10;
        console.log("arrow inner count after assignment:", count);  // 10
    };

    inner();
    console.log("arrow outer count:", count); // 5
}

console.log("\n--- Arrow function comparison ---");
outerWithArrow();

// Debugger task:
// Break at each console.log. Watch `count` in both scopes.
// Call stack inside inner: inner -> outer -> global script.
// Call stack inside arrow: inner (arrow) -> outerWithArrow -> global script.
