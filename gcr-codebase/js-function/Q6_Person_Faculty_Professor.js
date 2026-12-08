"use strict";
// Three-level prototype chain: Person -> Faculty -> Professor.
function Person(name) {
    this.name = name;
}
Person.prototype.introduce = function () {
    console.log(`Person name: ${this.name}`);
};

function Faculty(name, subject) {
    Person.call(this, name);
    this.subject = subject;
}
Faculty.prototype = Object.create(Person.prototype);
Faculty.prototype.constructor = Faculty;
Faculty.prototype.teach = function () {
    console.log(`Faculty teaches: ${this.subject}`);
};

function Professor(name, subject, designation) {
    Faculty.call(this, name, subject);
    this.designation = designation;
}
Professor.prototype = Object.create(Faculty.prototype);
Professor.prototype.constructor = Professor;
Professor.prototype.showDesignation = function () {
    console.log(`Designation: ${this.designation}`);
};

const professor = new Professor("Dr. Sharma", "JavaScript", "Professor");
console.log("Q6: PERSON -> FACULTY -> PROFESSOR");
professor.introduce();       // Person method.
professor.teach();           // Faculty method.
professor.showDesignation(); // Professor method.
