// Q1. Scope Conflict Resolver
// Global variable: available outside and inside functions.
let bonus = 5000;

function calculateSalary(isPermanent) {
    // salary and isPermanent are local to this function.
    let salary = 40000;
    let totalSalary = salary;

    // Add the global bonus only for permanent employees.
    if (isPermanent === true) {
        totalSalary += bonus;
    }

    console.log(`Permanent employee: ${isPermanent}`);
    console.log(`Total salary: Rs. ${totalSalary}`);
}

// Try true and false to see how the local value changes the result.
calculateSalary(true);
calculateSalary(false);

// The global bonus remains unchanged.
console.log(`Global bonus outside the function: Rs. ${bonus}`);
