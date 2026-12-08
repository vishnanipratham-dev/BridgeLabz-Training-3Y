"use strict";

// Q9: Fitness App Analytics using filter(), reduce() and map().
class FitnessAnalytics {
    constructor(workoutData) {
        if (!Array.isArray(workoutData) || workoutData.length === 0) {
            throw new Error("Workout dataset cannot be empty.");
        }
        this.workoutData = workoutData;
    }

    getActiveUsers() {
        return this.workoutData.filter(workout => workout.steps > 7000);
    }

    getAverageCalories() {
        const totalCalories = this.workoutData.reduce(
            (total, workout) => total + workout.calories,
            0
        );
        return totalCalories / this.workoutData.length;
    }

    getUserSummary() {
        return this.workoutData.map(workout =>
            `${workout.user} walked ${workout.steps} steps and burned ${workout.calories} calories.`
        );
    }
}

const workoutData = [
    { user: "A", steps: 8000, calories: 300 },
    { user: "B", steps: 12000, calories: 500 },
    { user: "C", steps: 4000, calories: 200 }
];

console.log("Q9: FITNESS APP ANALYTICS");
try {
    const analytics = new FitnessAnalytics(workoutData);
    console.log("Active users:", analytics.getActiveUsers());
    console.log("Average calories:", analytics.getAverageCalories());
    console.log("User summaries:", analytics.getUserSummary());
} catch (error) {
    console.log("Analytics error:", error.message);
}
