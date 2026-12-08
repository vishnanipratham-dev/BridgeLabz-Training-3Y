"use strict";
// Q4: setAttribute() stores the selected theme on the body element.
const themeButtons = document.querySelectorAll("[data-theme-choice]");
const themeLabel = document.getElementById("currentTheme");

themeButtons.forEach(button => {
    button.addEventListener("click", () => {
        const selectedTheme = button.getAttribute("data-theme-choice");
        document.body.setAttribute("data-theme", selectedTheme);
        document.body.setAttribute("data-current-theme", selectedTheme);
        themeLabel.textContent = `Current theme: ${selectedTheme}`;
    });
});
