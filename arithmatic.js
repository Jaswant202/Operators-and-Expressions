const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Enter the first number: ', (input1) => {
    rl.question('Enter the second number: ', (input2) => {
        let firstNum1 = parseFloat(input1);
        let secondNum1 = parseFloat(input2);

        // Matching the exact example output
        console.log(`Addition: ${firstNum1 + secondNum1}`);
        console.log(`Subtraction: ${firstNum1 - secondNum1}`);
        console.log(`Multiplication: ${firstNum1 * secondNum1}`);
        console.log(`Division: ${firstNum1 / secondNum1}`);
        console.log(`Modulus: ${firstNum1 % secondNum1}`);

        rl.close();
    });
});