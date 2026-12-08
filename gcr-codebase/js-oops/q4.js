"use strict";

// Q4: Manager inherits Employee and overrides the work() method.
class Employee {
    constructor(name, department) {
        this.name = name;
        this.department = department;
    }

    work() {
        console.log(`${this.name} works in the ${this.department} department.`);
    }
}

class Manager extends Employee {
    work() {
        console.log(`${this.name} manages the ${this.department} department and guides the team.`);
    }
}

const employee = new Employee("Aarav", "Development");
const manager = new Manager("Diya", "Development");

console.log("Q4: EMPLOYEE INHERITANCE AND POLYMORPHISM");
employee.work();
manager.work();

// Same method name, different behaviour depending on the object: polymorphism.
