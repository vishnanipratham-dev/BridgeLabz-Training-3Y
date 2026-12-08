"use strict";

// Q8: submitOrder() has a 50% chance of success.
function submitOrder() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() < 0.5) {
                resolve("Order submitted successfully");
            } else {
                reject(new Error("Order submission failed"));
            }
        }, 700);
    });
}

async function processOrder() {
    // Try at most three times. A successful attempt returns immediately.
    for (let attempt = 1; attempt <= 3; attempt++) {
        try {
            const result = await submitOrder();
            console.log(`Attempt ${attempt}: Success`);
            console.log(result);
            return;
        } catch (error) {
            console.log(`Attempt ${attempt}: Failed`);
        }
    }

    throw new Error("Order could not be processed");
}

console.log("Q8: ORDER RETRY MECHANISM");
processOrder().catch(error => {
    console.log("Final error:", error.message);
});
