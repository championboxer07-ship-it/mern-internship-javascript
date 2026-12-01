// Practice: Simple Calculator using Switch

let a = 20;
let b = 10;
let operator = "+";

switch (operator) {
    case "+":
        console.log("Result:", a + b);
        break;
    case "-":
        console.log("Result:", a - b);
        break;
    case "*":
        console.log("Result:", a * b);
        break;
    case "/":
        console.log("Result:", a / b);
        break;
    default:
        console.log("Invalid Operator");
}