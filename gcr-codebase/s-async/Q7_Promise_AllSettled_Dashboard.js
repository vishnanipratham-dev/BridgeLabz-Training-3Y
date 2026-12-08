"use strict";

// Q7: These functions finish after different delays.
function loadProfile() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() < 0.25) reject(new Error("Profile failed"));
            else resolve("Profile Loaded");
        }, 2000);
    });
}

function loadPosts() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() < 0.25) reject(new Error("Posts failed"));
            else resolve("Posts Loaded");
        }, 1500);
    });
}

function loadMessages() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() < 0.25) reject(new Error("Messages failed"));
            else resolve("Messages Loaded");
        }, 1000);
    });
}

async function loadDashboard() {
    const startTime = Date.now();

    // allSettled waits for every Promise, even if some of them reject.
    const results = await Promise.allSettled([
        loadProfile(),
        loadPosts(),
        loadMessages()
    ]);

    results.forEach((result, index) => {
        const moduleNames = ["Profile", "Posts", "Messages"];
        if (result.status === "fulfilled") {
            console.log(`${moduleNames[index]} succeeded: ${result.value}`);
        } else {
            console.log(`${moduleNames[index]} failed: ${result.reason.message}`);
        }
    });

    const endTime = Date.now();
    console.log(`Total time taken: ${endTime - startTime} ms`);
}

console.log("Q7: DASHBOARD MODULE LOADER");
loadDashboard();
