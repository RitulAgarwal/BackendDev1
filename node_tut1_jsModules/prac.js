// function calculateCircleArea(radius) {
// return Math.PI * radius ** 2;
// }
// console.log(calculateCircleArea(5)); // Output: 78.53981633974483
// console.log(calculateCircleArea(10)); // Output: 314.1592653589793

// function performOperation(num1, num2, operationCallback) {
//     return operationCallback(num1, num2);
//     }
//     function add(x, y) {
//     return x + y;
//     }
//     function subtract(x, y) {
//     return x - y;
//     }
//     function multiply(x, y) {
//     return x * y;
//     }
//     function divide(x, y) {
//     return x / y;
//     }
//     console.log(performOperation(10, 5, add)); // Output: 15
//     console.log(performOperation(10, 5, subtract)); // Output: 5
//     console.log(performOperation(10, 5, multiply)); // Output: 50
//     console.log(performOperation(10, 5, divide)); // Output: 2

const fs = require('fs');
fs.readFile('notes.txt', 'utf8', (err, data) => {
if (err) {
console.error("Error reading file:", err);
return;
}
console.log(data);
});