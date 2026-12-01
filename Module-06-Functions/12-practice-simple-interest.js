// Practice: Simple Interest Calculator

function calculateSimpleInterest(principal, rate, time) {
    return (principal * rate * time) / 100;
}

let interest = calculateSimpleInterest(10000, 5, 2);

console.log("Simple Interest:", interest);