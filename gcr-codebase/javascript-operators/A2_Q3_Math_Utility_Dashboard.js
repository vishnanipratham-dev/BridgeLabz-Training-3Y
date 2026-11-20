// Q3. Math Utility Dashboard
const x = 16.75;

const roundedValue = Math.round(x);
const squareRoot = Math.sqrt(x);
const cube = Math.pow(x, 3);

// Random whole number from 10 to 50 inclusive.
const randomNumber = Math.floor(Math.random() * 41) + 10;

console.log(`
Math Utility Dashboard
----------------------
Original Number: ${x}
Rounded Value: ${roundedValue}
Square Root: ${squareRoot.toFixed(2)}
Power (x^3): ${cube.toFixed(2)}
Random Number (10-50): ${randomNumber}
`);
