// 1. Calculates and logs the result of the expressions
console.log("--- Expression Calculations ---");

const res1 = 10 + 3 * 5;
console.log(`1. 10 + 3 * 5 = ${res1}`);

const res2 = (10 + 3) * 5;
console.log(`2. (10 + 3) * 5 = ${res2}`);

const res3 = 20 / 2 + 3;
console.log(`3. 20 / 2 + 3 = ${res3}`);

const res4 = 20 / (2 + 3);
console.log(`4. 20 / (2 + 3) = ${res4}`);

console.log("\n--- Explanation of Differences ---");

// 5. Explanation of the difference in the results due to operator precedence
console.log("Explanation:");
console.log("- In expression 1, Multiplication (*) happens before Addition (+), so 3 * 5 = 15, then 10 + 15 = 25.");
console.log("- In expression 2, Parentheses () force the Addition to happen first, so 10 + 3 = 13, then 13 * 5 = 65.");
console.log("- In expression 3, Division (/) happens before Addition (+), so 20 / 2 = 10, then 10 + 3 = 13.");
console.log("- In expression 4, Parentheses () force the Addition to happen first, so 2 + 3 = 5, then 20 / 5 = 4.");