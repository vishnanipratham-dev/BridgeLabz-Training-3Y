"use strict";
// Q5: Clicking a thumbnail opens its larger image in a modal.
const gallery = document.getElementById("gallery");
const modal = document.getElementById("modal");
const modalContent = document.getElementById("modalContent");
const largeImage = document.getElementById("largeImage");

gallery.addEventListener("click", event => {
    if (event.target.tagName !== "IMG") return;
    largeImage.src = event.target.src.replace("/400/300", "/1000/750");
    largeImage.alt = event.target.alt;
    modal.hidden = false;
});

// Clicking the dark area outside the content closes the modal.
modal.addEventListener("click", () => modal.hidden = true);
// stopPropagation prevents a click inside the modal from reaching the backdrop.
modalContent.addEventListener("click", event => event.stopPropagation());
document.getElementById("closeButton").addEventListener("click", () => modal.hidden = true);
