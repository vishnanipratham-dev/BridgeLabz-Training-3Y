"use strict";
// Q9: Validate inputs and prevent submission when any value is invalid.
const form = document.getElementById("form");
const fields = ["name", "email", "password"];
const successMessage = document.getElementById("success");

function validateField(fieldName) {
    const field = document.getElementById(fieldName);
    const error = document.getElementById(`${fieldName}Error`);
    const value = field.value.trim();
    let message = "";

    if (fieldName === "name" && !value) message = "Name is required.";
    if (fieldName === "email" && (!value || !value.includes("@"))) message = "Enter an email containing @.";
    if (fieldName === "password" && field.value.length < 6) message = "Password must be at least 6 characters.";

    error.textContent = message;
    return message === "";
}

fields.forEach(fieldName => {
    document.getElementById(fieldName).addEventListener("input", () => {
        validateField(fieldName);
        successMessage.textContent = "";
    });
});

form.addEventListener("submit", event => {
    event.preventDefault(); // Stop the browser's normal form submission.
    const allValid = fields.map(validateField).every(Boolean);

    if (allValid) {
        successMessage.textContent = "Form Submitted Successfully";
        console.log(successMessage.textContent);
    } else {
        successMessage.textContent = "";
    }
});
