const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter radius: ", function(radius) {
    console.log(calculateCircleArea(Number(radius)));
    rl.close();
});

function calculateCircleArea(radius) {
    if (radius < 0) {
        throw new Error("Radius cannot be negative");
    }
    return Math.PI * radius * radius;
}


function calculateCircumference(radius) {
    if (radius < 0) {
        throw new Error("Radius cannot be negative");
    }
    return 2 * Math.PI * radius;
}       
console.log(calculateCircleArea(Number(radius)));