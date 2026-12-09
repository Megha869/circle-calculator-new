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
        console.log("Area of Circle:", calculateCircleArea(radius));
        console.log("Circumference of Circle:", calculateCircumference(radius));          
    }

    rl.close();
});

