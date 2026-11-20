// Q6. Event-Based Counter Simulation
let count = 0;

// This outer function contains nested counter functions.
function runCounter() {
    // Nested function: it can access the count variable.
    function showCount(action) {
        console.log(`${action}. Current count: ${count}`);
    }

    function increment() {
        count++;
        showCount("Increment clicked");
    }

    function decrement() {
        count--;
        showCount("Decrement clicked");
    }

    // Simulate clicks by calling the functions.
    increment();
    increment();
    decrement();
}

runCounter();
console.log(`Final count outside the function: ${count}`);
