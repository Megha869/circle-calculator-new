
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function calculateCircleArea(radius) {
    return Math.PI * radius * radius;
}

function calculateCircumference(radius) {
    return 2 * Math.PI * radius;
}

rl.question("Enter radius: ", function(radius) {
    radius = Number(radius);

    if (isNaN(radius) || radius < 0) {
        console.log("Please enter a valid positive radius.");
    } else {
        console.log("Circle Area:", calculateCircleArea(radius));
        console.log("Circle Circumference:", calculateCircumference(radius));
    }

    rl.close();
});



