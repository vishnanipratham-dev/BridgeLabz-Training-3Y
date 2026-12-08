"use strict";

// Q3 – Transaction Validator
const transactions = [
    { id: 1, amount: 2000 },
    { id: 2, amount: -500 },
    { id: 3 },
    null
];

class TransactionValidationError extends Error {
    constructor(message, type) {
        super(message);
        this.name = "TransactionValidationError";
        this.type = type;
    }
}

const validTransactions = [];
const invalidTransactions = [];

console.log("Q3: TRANSACTION VALIDATOR");

for (const transaction of transactions) {
    try {
        // Suggested breakpoint: inspect transaction, validTransactions and invalidTransactions.
        if (transaction === null) {
            throw new TransactionValidationError("Transaction entry is null.", "NULL_ENTRY");
        }
        if (transaction.id === undefined || transaction.amount === undefined) {
            throw new TransactionValidationError("Transaction is missing id or amount.", "MISSING_FIELD");
        }
        if (typeof transaction.amount !== "number" || !Number.isFinite(transaction.amount)) {
            throw new TransactionValidationError("Amount must be a finite number.", "INVALID_AMOUNT");
        }
        if (transaction.amount < 0) {
            throw new TransactionValidationError("Transaction amount cannot be negative.", "NEGATIVE_AMOUNT");
        }

        validTransactions.push(transaction);
        console.log(`Valid transaction: ID ${transaction.id}, Amount ₹${transaction.amount}`);
    } catch (error) {
        const record = {
            transaction,
            type: error.type || "UNEXPECTED_ERROR",
            message: error.message
        };
        invalidTransactions.push(record);
        console.log(`Invalid transaction [${record.type}]: ${record.message}`);
    }
}

console.log("\n--- FINAL REPORT ---");
console.log("Valid transactions:", validTransactions);
console.log("Invalid transactions:", invalidTransactions);
console.log(`Successful: ${validTransactions.length}`);
console.log(`Failed: ${invalidTransactions.length}`);
