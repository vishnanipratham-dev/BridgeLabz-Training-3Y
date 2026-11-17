// Q2. Multi-Type Data Summary

// Create variables with different JavaScript data types
const userName = "Pratham";                    // String
const userAge = 20;                            // Number
const isStudent = true;                        // Boolean
const subjects = ["JavaScript", "HTML", "CSS"]; // Array
const student = { name: "Pratham", year: 3 };   // Object
const middleName = null;                       // Null
let phoneNumber;                               // Undefined

// Create a report containing each variable's label, value, and type
const dataReport = [
    { Label: "User Name", Value: userName, Type: typeof userName },
    { Label: "User Age", Value: userAge, Type: typeof userAge },
    { Label: "Is Student", Value: isStudent, Type: typeof isStudent },
    { Label: "Subjects", Value: subjects.join(", "), Type: Array.isArray(subjects) ? "array" : typeof subjects },
    { Label: "Student Object", Value: JSON.stringify(student), Type: typeof student },
    { Label: "Middle Name", Value: middleName, Type: middleName === null ? "null" : typeof middleName },
    { Label: "Phone Number", Value: phoneNumber, Type: typeof phoneNumber }
];

// Print the complete report using one console.table() statement
console.table(dataReport);
