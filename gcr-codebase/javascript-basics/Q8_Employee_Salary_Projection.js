// Q8. Employee Salary Projection

// Starting salary and yearly increment percentage
const currentSalary = 30000;
const annualIncrementRate = 10;

let salary = currentSalary;
const salaryReport = [];

// Calculate salary for each of the next five years
for (let year = 1; year <= 5; year++) {
    // Increase salary by the annual increment rate
    salary += salary * (annualIncrementRate / 100);

    // Store the rounded salary for the table
    salaryReport.push({
        Year: year,
        Salary: Math.round(salary)
    });
}

// Print all five years in a formatted table
console.table(salaryReport);
