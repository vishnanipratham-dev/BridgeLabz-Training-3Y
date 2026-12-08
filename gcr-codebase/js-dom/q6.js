"use strict";
// Q6: Filter rows while the user types. Matching is case-insensitive.
const searchInput = document.getElementById("search");
const tableRows = document.querySelectorAll("#studentRows tr");
const noResults = document.getElementById("noResults");

searchInput.addEventListener("input", () => {
    const searchText = searchInput.value.toLowerCase().trim();
    let visibleCount = 0;

    tableRows.forEach(row => {
        const rowText = row.textContent.toLowerCase();
        const matches = rowText.includes(searchText);
        row.hidden = !matches;
        if (matches) visibleCount++;
    });

    noResults.hidden = visibleCount !== 0;
});
