"use strict";

// Q6 – Employee Management System
class Employee {
    constructor(id, name, department, monthlySalary) {
        this.id = id;
        this.name = name;
        this.department = department;
        this.monthlySalary = Number(monthlySalary);
        if (!Number.isFinite(this.monthlySalary) || this.monthlySalary < 0) {
            throw new TypeError("Salary must be a non-negative number.");
        }
    }

    getAnnualSalary() {
        return this.monthlySalary * 12;
    }

    applyBonus(percent) {
        if (!Number.isFinite(percent) || percent < 0) {
            throw new RangeError("Bonus percentage must be non-negative.");
        }
        this.monthlySalary += this.monthlySalary * percent / 100;
    }
}

const employees = [
    new Employee(1, "Aarav", "IT", 45000),
    new Employee(2, "Diya", "HR", 38000),
    new Employee(3, "Kabir", "Finance", 52000),
    new Employee(4, "Meera", "IT", 48000),
    new Employee(5, "Rohan", "Marketing", 41000)
];

console.log("Q6: EMPLOYEE MANAGEMENT SYSTEM");
employees[0].applyBonus(10); // Apply a 10% bonus to demonstrate the method.

employees.forEach(employee => {
    console.log(
        `ID: ${employee.id} | ${employee.name} | ${employee.department} | ` +
        `Monthly: ₹${employee.monthlySalary.toFixed(2)} | Annual: ₹${employee.getAnnualSalary().toFixed(2)}`
    );
});

const totalAnnualPayout = employees.reduce(
    (total, employee) => total + employee.getAnnualSalary(),
    0
);
console.log(`\nTotal annual company payout: ₹${totalAnnualPayout.toFixed(2)}`);
