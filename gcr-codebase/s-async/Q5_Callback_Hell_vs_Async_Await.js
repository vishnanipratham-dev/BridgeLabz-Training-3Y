"use strict";

// Q5: Each pipeline stage takes one second.
function runStage(stageName, callback) {
    setTimeout(() => {
        console.log(stageName);
        callback();
    }, 1000);
}

console.log("Q5: CALLBACK HELL VERSION");

// Nested callbacks work, but become difficult to read as stages increase.
runStage("Design completed", () => {
    runStage("Build completed", () => {
        runStage("Test completed", () => {
            runStage("Deploy completed", () => {
                runStage("Celebrate!", () => {
                    console.log("Callback pipeline finished.");
                    runAsyncVersion();
                });
            });
        });
    });
});

function waitForStage(stageName) {
    return new Promise(resolve => {
        setTimeout(() => {
            console.log(stageName);
            resolve();
        }, 1000);
    });
}

// async/await lets us write asynchronous steps in a clear top-to-bottom order.
async function runAsyncVersion() {
    console.log("\nQ5: ASYNC/AWAIT VERSION");
    await waitForStage("Design completed");
    await waitForStage("Build completed");
    await waitForStage("Test completed");
    await waitForStage("Deploy completed");
    await waitForStage("Celebrate!");
    console.log("Async/await pipeline finished.");
}

// Readability note:
// async/await avoids deeply nested callback functions and makes the sequence
// easier to follow. await pauses this async function, not the whole program.
