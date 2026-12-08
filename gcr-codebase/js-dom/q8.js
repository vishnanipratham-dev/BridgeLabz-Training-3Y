"use strict";
// Q8: Build a dropdown without using a select element.
const dropdown = document.getElementById("dropdown");
const dropdownButton = document.getElementById("dropdownButton");
const options = document.getElementById("options");

dropdownButton.addEventListener("click", () => {
    options.hidden = !options.hidden;
});

options.addEventListener("click", event => {
    if (event.target.classList.contains("option")) {
        dropdownButton.textContent = event.target.textContent;
        options.hidden = true;
    }
});

// Capturing phase: this listener runs before events reach the clicked target.
// It closes the dropdown when the click happens outside the dropdown.
document.addEventListener("click", event => {
    if (!dropdown.contains(event.target)) options.hidden = true;
}, true);
