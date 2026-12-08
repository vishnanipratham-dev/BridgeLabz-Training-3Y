"use strict";
// Q1: Event delegation means handling child button clicks on their parent list.
const productInput = document.getElementById("productInput");
const addButton = document.getElementById("addButton");
const productList = document.getElementById("products");
let editingItem = null;

function saveEdit() {
    if (!editingItem) return;
    const textBox = editingItem.querySelector(".edit-input");
    const newName = textBox.value.trim();
    if (newName) editingItem.querySelector(".product-name").textContent = newName;
    else editingItem.remove();
    editingItem.classList.remove("editing");
    editingItem = null;
}

function addProduct(name) {
    const item = document.createElement("li");
    const nameSpan = document.createElement("span");
    nameSpan.className = "product-name";
    nameSpan.textContent = name;
    const editButton = document.createElement("button");
    editButton.textContent = "Edit";
    editButton.dataset.action = "edit";
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.dataset.action = "delete";
    item.append(nameSpan, editButton, deleteButton);
    productList.appendChild(item);
}

addButton.addEventListener("click", () => {
    const name = productInput.value.trim();
    if (!name) return alert("Enter a product name.");
    addProduct(name);
    productInput.value = "";
});

// One listener handles Edit and Delete for every list item.
productList.addEventListener("click", event => {
    const action = event.target.dataset.action;
    const item = event.target.closest("li");
    if (!action || !item) return;

    if (action === "delete") {
        if (editingItem === item) editingItem = null;
        item.remove();
    } else if (action === "edit") {
        if (editingItem && editingItem !== item) saveEdit();
        if (item.querySelector(".edit-input")) return;
        editingItem = item;
        const currentName = item.querySelector(".product-name").textContent;
        const input = document.createElement("input");
        input.className = "edit-input";
        input.value = currentName;
        item.querySelector(".product-name").replaceWith(input);
        input.focus();
        input.addEventListener("keydown", keyEvent => {
            if (keyEvent.key === "Enter") {
                const span = document.createElement("span");
                span.className = "product-name";
                span.textContent = input.value.trim() || currentName;
                input.replaceWith(span);
                saveEdit();
            }
        });
        // Keep the edited input in place until blur; saveEdit reads it.
    }
});

// Clicking outside the currently edited item automatically saves it.
document.addEventListener("click", event => {
    if (editingItem && !editingItem.contains(event.target) &&
        !event.target.matches("#addButton")) {
        const input = editingItem.querySelector(".edit-input");
        if (input) {
            const span = document.createElement("span");
            span.className = "product-name";
            span.textContent = input.value.trim() || "Unnamed product";
            input.replaceWith(span);
        }
        saveEdit();
    }
});
