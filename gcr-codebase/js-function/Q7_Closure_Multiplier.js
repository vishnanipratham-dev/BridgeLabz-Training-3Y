"use strict";
// A closure remembers variables from its outer function.
function makeMultiplier(multiplier) {
    return function (number) {
        // The returned function remembers the multiplier value.
        return number * multiplier;
    };
}

const triple = makeMultiplier(3);
const double = makeMultiplier(2);

console.log("Q7: CLOSURE");
console.log(triple(5)); // 15
console.log(double(5)); // 10
