// Q3. Monthly Expense Tracker

// Monthly expenses for five categories
const expenses = {
    food: 4500,
    travel: 1500,
    rent: 8000,
    bills: 2000,
    leisure: 1000
};

// Add all category expenses
let totalExpense = 0;

for (const category in expenses) {
    totalExpense += expenses[category];
}

// Calculate average expense across five categories
const averageExpense = totalExpense / 5;

// Add 10% tax using an assignment operator
const taxRate = 10;
let finalAmount = totalExpense;
finalAmount += finalAmount * (taxRate / 100);

// Display values rounded to two decimal places
console.log(`Total Expense: Rs. ${totalExpense.toFixed(2)}`);
console.log(`Average Expense: Rs. ${averageExpense.toFixed(2)}`);
console.log(`Final Amount after 10% tax: Rs. ${finalAmount.toFixed(2)}`);
