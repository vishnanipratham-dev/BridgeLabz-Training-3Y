"use strict";
// Q3: Show one form step at a time and validate before moving forward.
const steps = document.querySelectorAll(".step");
const errorMessage = document.getElementById("error");
const backButton = document.getElementById("backButton");
const nextButton = document.getElementById("nextButton");
const form = document.getElementById("multiForm");
const summary = document.getElementById("summary");
let currentStep = 0;

function showStep() {
    steps.forEach((step, index) => step.hidden = index !== currentStep);
    backButton.hidden = currentStep === 0;
    nextButton.textContent = currentStep === 2 ? "Submit" : "Next";
    errorMessage.textContent = "";
}

function validateCurrentStep() {
    const values = [
        document.getElementById("name").value.trim(),
        document.getElementById("email").value.trim(),
        document.getElementById("password").value
    ];
    if (currentStep === 0 && !values[0]) return "Please enter your name.";
    if (currentStep === 1 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values[1])) return "Please enter a valid email.";
    if (currentStep === 2 && values[2].length < 6) return "Password must be at least 6 characters.";
    return "";
}

nextButton.addEventListener("click", () => {
    const error = validateCurrentStep();
    if (error) { errorMessage.textContent = error; return; }
    if (currentStep < 2) {
        currentStep++;
        showStep();
    } else {
        form.hidden = true;
        summary.hidden = false;
        summary.textContent = `Form completed!\nName: ${document.getElementById("name").value}\nEmail: ${document.getElementById("email").value}`;
    }
});
backButton.addEventListener("click", () => {
    if (currentStep > 0) currentStep--;
    showStep();
});
showStep();
