// Q9. Odd-Even Number Analyzer
const results = [];

// Check every number from 1 to 30.
for (let number = 1; number <= 30; number++) {
    let result;

    // Check FizzBuzz first, before checking even or odd.
    if (number % 3 === 0 && number % 5 === 0) {
        result = "FizzBuzz";
    } else if (number % 2 === 0) {
        result = "Even";
    } else {
        result = "Odd";
    }

    // Store each number and its result in a new array.
    results.push(`${number}: ${result}`);
}

console.log(results);
