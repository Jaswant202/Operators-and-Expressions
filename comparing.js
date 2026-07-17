const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const question = (query) => new Promise((resolve) => rl.question(query, resolve));

async function run() {
    // 1. Accepts two numbers from the user
    const input1 = await question('Enter the first number: ');
    const input2 = await question('Enter the second number: ');

    const firstNum2 = parseFloat(input1);
    const secondNum2 = parseFloat(input2);

    // 2. Uses comparison operators to check values
    console.log(`Is first number greater than second? ${firstNum2 > secondNum2}`);
    console.log(`Is first number less than second? ${firstNum2 < secondNum2}`);
    console.log(`Are the two numbers equal? ${firstNum2 === secondNum2}`);

    rl.close();
}

run();