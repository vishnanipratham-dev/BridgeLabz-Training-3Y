"use strict";

// Q4: Both servers are started together.
// Server A takes 2 seconds and Server B takes 3 seconds.
function contactServer(serverName, delay) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // Random failure to practise Promise error handling.
            if (Math.random() < 0.15) {
                reject(new Error(`${serverName} failed to respond.`));
            } else {
                resolve(`${serverName} responded`);
            }
        }, delay);
    });
}

console.log("Q4: SERVER RESPONSE RACE");

const serverA = contactServer("Server A", 2000);
const serverB = contactServer("Server B", 3000);

// Promise.race() settles with the first server that succeeds or fails.
Promise.race([serverA, serverB])
    .then(response => console.log("Fastest response:", response))
    .catch(error => console.log("Fastest response failed:", error.message));

// Promise.all() completes only when both succeed; it rejects if either fails.
Promise.all([serverA, serverB])
    .then(() => console.log("Deployment completed for all servers"))
    .catch(error => console.log("Deployment error:", error.message));
