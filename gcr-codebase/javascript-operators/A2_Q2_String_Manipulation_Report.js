// Q2. String Manipulation Report
const productName = " wireless headphones PRO ";

// Remove outside spaces and convert all letters to lowercase.
const trimmedName = productName.trim().toLowerCase();

// Split into words, capitalize each word, and join them.
const words = trimmedName.split(" ");
const capitalizedWords = words.map(function(word) {
    return word.charAt(0).toUpperCase() + word.slice(1);
});

let cleanedTitle = capitalizedWords.join(" ");

// Replace Pro with Pro Edition.
cleanedTitle = cleanedTitle.replace("Pro", "Pro Edition");

console.log(`Cleaned Product Title: ${cleanedTitle}`);
console.log(`Title Length: ${cleanedTitle.length}`);
