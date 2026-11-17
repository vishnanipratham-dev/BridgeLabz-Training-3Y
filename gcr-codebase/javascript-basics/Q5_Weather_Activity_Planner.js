// Q5. Weather Activity Planner

// Weather details (change these values to test different conditions)
const temperature = 22;
const isRaining = false;
const windSpeed = 10;

// Select an activity based on weather conditions
if (isRaining) {
    console.log("Stay indoors with hot coffee.");
} else if (temperature > 35) {
    console.log("Go swimming.");
} else if (temperature < 15 && windSpeed > 20) {
    console.log("Too cold and windy — stay home.");
} else if (temperature >= 15 && temperature <= 35 && !isRaining) {
    console.log("Perfect day for a walk.");
} else {
    console.log("Stay safe and check the weather.");
}
