// Q4. Academic Performance Evaluator

// Marks in five subjects (each subject is out of 100)
const marks = [88, 76, 91, 82, 85];

// Calculate total marks and average
let totalMarks = 0;

for (let i = 0; i < marks.length; i++) {
    totalMarks += marks[i];
}

const average = totalMarks / marks.length;

// Since each subject is out of 100, average is also the percentage
const percentage = average;

// Check whether any subject has marks below 35
const hasFailedSubject = marks.some(mark => mark < 35);

// Decide the result using conditions and logical operators
if (hasFailedSubject || percentage < 50) {
    console.log("Detained");
} else if (percentage >= 85) {
    console.log("Promoted with Distinction");
} else if (percentage >= 50 && percentage < 85) {
    console.log("Promoted");
}

console.log(`Total Marks: ${totalMarks}`);
console.log(`Average: ${average.toFixed(2)}`);
console.log(`Percentage: ${percentage.toFixed(2)}%`);
