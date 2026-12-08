"use strict";

// Q7: BankAccount uses a private field (#balance).
class BankAccount {
    #balance;

    constructor(initialBalance = 0) {
        if (initialBalance < 0) {
            throw new Error("Initial balance cannot be negative.");
        }
        this.#balance = initialBalance;
    }

    deposit(amount) {
        if (!Number.isFinite(amount) || amount <= 0) {
            throw new Error("Deposit amount must be greater than zero.");
        }
        this.#balance += amount;
        console.log(`Deposited ₹${amount}`);
    }

    withdraw(amount) {
        if (!Number.isFinite(amount) || amount <= 0) {
            throw new Error("Withdrawal amount must be greater than zero.");
        }
        if (amount > this.#balance) {
            throw new Error("Insufficient balance.");
        }
        this.#balance -= amount;
        console.log(`Withdrawn ₹${amount}`);
    }

    getBalance() {
        return this.#balance;
    }
}

console.log("Q7: BANKING APPLICATION");
const account = new BankAccount(1000);

account.deposit(500);
console.log("Balance:", account.getBalance());

try {
    account.withdraw(200);
    account.withdraw(2000); // This withdrawal is more than the available balance.
} catch (error) {
    console.log("Transaction error:", error.message);
}

console.log("Final balance:", account.getBalance());
