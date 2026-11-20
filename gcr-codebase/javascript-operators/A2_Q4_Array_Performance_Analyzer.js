// Q4. Array Performance Analyzer
const scores = [];

// Generate 8 random scores between 30 and 100 inclusive.
for (let i = 0; i < 8; i++) {
    const randomScore = Math.floor(Math.random() * 71) + 30;
    scores.push(randomScore);
}

const highestScore = Math.max(...scores);
const lowestScore = Math.min(...scores);

// Add all scores using reduce().
const totalScore = scores.reduce(function(total, score) {
    return total + score;
}, 0);

const averageScore = totalScore / scores.length;

// Keep only scores of 50 or above.
const passedScores = scores.filter(function(score) {
    return score >= 50;
});

// Use map() to make a numbered list for display.
const scoreReport = scores.map(function(score, index) {
    return `Student ${index + 1}: ${score}`;
});

console.log("Student Scores:");
console.log(scoreReport);
console.log(`All Scores: ${scores}`);
console.log(`Highest Score: ${highestScore}`);
console.log(`Lowest Score: ${lowestScore}`);
console.log(`Average Score: ${averageScore.toFixed(2)}`);
console.log(`Students Passed: ${passedScores.length}`);
