"use strict";

// Q1: Student Result Processing using reduce() and a class.
class Student {
    constructor(name, marks) {
        this.name = name;
        this.marks = marks;
    }

    calculateAverage() {
        if (this.marks.length === 0) {
            throw new Error("Marks list cannot be empty.");
        }

        const total = this.marks.reduce((sum, mark) => sum + mark, 0);
        return total / this.marks.length;
    }

    getGrade() {
        const average = this.calculateAverage();
        if (average >= 80) return "A";
        if (average >= 60) return "B";
        if (average >= 40) return "C";
        return "F";
    }
}

const students = [
    new Student("Aarav", [85, 90, 88]),
    new Student("Diya", [72, 68, 75]),
    new Student("Kabir", [32, 45, 38])
];

console.log("Q1: STUDENT RESULT PROCESSING");
students.forEach(student => {
    console.log(
        `${student.name} | Average: ${student.calculateAverage().toFixed(2)} | Grade: ${student.getGrade()}`
    );
});

// Grade ranges are chosen for this example because the assignment does not specify them.
