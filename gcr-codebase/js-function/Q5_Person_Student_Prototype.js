"use strict";
// Parent constructor.
function Person(name) {
    this.name = name;
}
Person.prototype.showName = function () {
    console.log(`Name: ${this.name}`);
};

// Child constructor calls the parent constructor.
function Student(name, branch) {
    Person.call(this, name);
    this.branch = branch;
}

// Link Student's prototype to Person's prototype.
Student.prototype = Object.create(Person.prototype);
Student.prototype.constructor = Student;

Student.prototype.showBranch = function () {
    console.log(`Branch: ${this.branch}`);
};

const student = new Student("Pratham", "Computer Science");
console.log("Q5: PERSON TO STUDENT INHERITANCE");
student.showName();   // Inherited from Person.
student.showBranch(); // Student's own method.
console.log("Person is in prototype chain:", Person.prototype.isPrototypeOf(student));
