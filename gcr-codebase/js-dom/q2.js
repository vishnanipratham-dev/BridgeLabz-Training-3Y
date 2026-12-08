"use strict";
// Q2: Keep the text length at or below 100 characters.
const messageBox = document.getElementById("message");
const counter = document.getElementById("counter");
const resetButton = document.getElementById("resetButton");
const maximumCharacters = 100;

function updateCounter() {
    const remaining = maximumCharacters - messageBox.value.length;
    counter.textContent = `${remaining} characters remaining`;
    counter.classList.toggle("warning", remaining <= 20 && remaining > 0);
    counter.classList.toggle("danger", remaining === 0);
}

messageBox.addEventListener("beforeinput", event => {
    // preventDefault stops an input action that would exceed the limit.
    const selectedLength = messageBox.selectionEnd - messageBox.selectionStart;
    const insertedLength = event.data ? event.data.length : 0;
    const newLength = messageBox.value.length - selectedLength + insertedLength;
    if (newLength > maximumCharacters) event.preventDefault();
});
messageBox.addEventListener("input", updateCounter);
resetButton.addEventListener("click", () => {
    messageBox.value = "";
    updateCounter();
});
updateCounter();
