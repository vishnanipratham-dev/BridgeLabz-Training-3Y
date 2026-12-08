"use strict";

// Q4 – Debugging Mystery
// The original line `greeting = "Welcome"` throws ReferenceError in strict mode
// because assigning to an undeclared identifier is not allowed.

function showMessageWithBug() {
    try {
        greeting = "Welcome"; // Intentional bug: greeting was never declared.
        console.log(greeting);
    } catch (error) {
        console.log("Expected strict-mode error:", error.name + ": " + error.message);
    }
}

function showMessageFixed() {
    const greeting = "Welcome"; // Correct: declare the variable in local scope.
    console.log("Fixed output:", greeting);
}

console.log("Q4: DEBUGGING MYSTERY");
showMessageWithBug();
showMessageFixed();

// VS Code debugger task:
// 1. Put a breakpoint on the assignment inside showMessageWithBug.
// 2. Watch `greeting` (it is not declared in this scope) and inspect the Call Stack.
// 3. Step into showMessageFixed and watch its local `greeting` variable.
// Call stack while paused in either function: showMessage... -> global script.
