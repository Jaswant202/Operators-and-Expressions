const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const question = (query) => new Promise((resolve) => rl.question(query, resolve));

async function run() {
    // 1. Accepts weight and height inputs from the user
    const weightInput = await question('Enter weight (kg): ');
    const heightInput = await question('Enter height (m): ');

    const weight = parseFloat(weightInput);
    const height = parseFloat(heightInput);

    // Calculate BMI using the formula: BMI = weight / (height * height)
    const bmi = weight / (height * height);

    // Log the calculated BMI formatted to 2 decimal places
    console.log(`BMI: ${bmi.toFixed(2)}`);

    // 2. Use comparison operators to categorize the BMI
    let category = "";
    if (bmi < 18.5) {
        category = "Underweight";
    } else if (bmi >= 18.5 && bmi < 24.9) {
        category = "Normal weight";
    } else if (bmi >= 25 && bmi < 29.9) {
        category = "Overweight";
    } else if (bmi >= 30) {
        category = "Obesity";
    }

    console.log(`Category: ${category}`);

    rl.close();
}

run();