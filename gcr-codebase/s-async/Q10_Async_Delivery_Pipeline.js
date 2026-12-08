"use strict";

// Q10: Each delivery step returns a Promise with a random 1–2 second delay.
// Each step can also fail randomly.
function runDeliveryStep(stepName, successMessage) {
    return new Promise((resolve, reject) => {
        const delay = 1000 + Math.floor(Math.random() * 1001);

        setTimeout(() => {
            if (Math.random() < 0.15) {
                reject(new Error(`${stepName} failed`));
            } else {
                console.log(successMessage);
                resolve();
            }
        }, delay);
    });
}

async function runPipeline() {
    console.log("Start Pipeline");

    try {
        await runDeliveryStep("takeOrder", "Step 1: Order taken");
        await runDeliveryStep("prepare", "Step 2: Food prepared");
        await runDeliveryStep("pack", "Step 3: Package ready");
        await runDeliveryStep("dispatch", "Step 4: Out for delivery");
        await runDeliveryStep("deliver", "Delivery completed!");
    } catch (error) {
        console.log("Pipeline failed!");
        console.log("Reason:", error.message);
    }
}

// await pauses this function until the current Promise settles.
// The JavaScript event loop can continue handling other work meanwhile.
console.log("Q10: ASYNC DELIVERY PIPELINE");
runPipeline();
