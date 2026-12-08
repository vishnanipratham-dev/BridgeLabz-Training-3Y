"use strict";
// Same Person -> Student example using ES6 classes.
class Person {
    constructor(name) {
        this.name = name;
    }
    showName() {
        console.log(`Name: ${this.name}`);
    }
}

class Student extends Person {
    constructor(name, branch) {
        super(name); // Calls the parent class constructor.
        this.branch = branch;
    }
    showBranch() {
        console.log(`Branch: ${this.branch}`);
    }
}

const student = new Student("Pratham", "Computer Science");
console.log("Q9: ES6 CLASS INHERITANCE");
student.showName();   // Inherited from Person.
student.showBranch(); // Student's own method.
console.log("Is Person:", student instanceof Person);
console.log("Is Student:", student instanceof Student);
// Compare with Q5: both examples demonstrate the same inheritance relationship.
