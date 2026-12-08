"use strict";

// Q3 – Library Management System (Classes + Objects)
class Book {
    constructor(title, author, isbn, isIssued = false) {
        this.title = title;
        this.author = author;
        this.isbn = String(isbn);
        this.isIssued = isIssued;
    }

    issueBook() {
        if (this.isIssued) {
            console.log(`"${this.title}" is already issued.`);
            return false;
        }
        this.isIssued = true;
        console.log(`"${this.title}" has been issued.`);
        return true;
    }

    returnBook() {
        if (!this.isIssued) {
            console.log(`"${this.title}" was not issued.`);
            return false;
        }
        this.isIssued = false;
        console.log(`"${this.title}" has been returned.`);
        return true;
    }
}

const books = [
    new Book("The Alchemist", "Paulo Coelho", "9780061122415"),
    new Book("Atomic Habits", "James Clear", "9780735211292"),
    new Book("Wings of Fire", "A. P. J. Abdul Kalam", "9788173711466", true)
];

function displayAvailableBooks() {
    console.log("\nAvailable books:");
    books.filter(book => !book.isIssued)
        .forEach(book => console.log(`${book.title} | ${book.author} | ISBN: ${book.isbn}`));
}

function issueByISBN(isbn) {
    const book = books.find(item => item.isbn === String(isbn));
    if (!book) {
        console.log(`No book found with ISBN ${isbn}.`);
        return false;
    }
    return book.issueBook();
}

console.log("Q3: LIBRARY MANAGEMENT SYSTEM");
displayAvailableBooks();
issueByISBN("9780061122415");
displayAvailableBooks();
