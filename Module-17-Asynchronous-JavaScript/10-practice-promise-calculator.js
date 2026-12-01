function calculate(a, b, operation) {
    return new Promise(function(resolve, reject) {
        if (operation === "add") {
            resolve(a + b);
        } else if (operation === "subtract") {
            resolve(a - b);
        } else if (operation === "multiply") {
            resolve(a * b);
        } else if (operation === "divide") {
            if (b === 0) {
                reject(new Error("Cannot divide by zero"));
            } else {
                resolve(a / b);
            }
        } else {
            reject(new Error("Invalid operation"));
        }
    });
}

async function main() {
    try {
        console.log("Addition:", await calculate(10, 5, "add"));
        console.log("Subtraction:", await calculate(10, 5, "subtract"));
        console.log("Multiplication:", await calculate(10, 5, "multiply"));
        console.log("Division:", await calculate(10, 5, "divide"));
    } catch (error) {
        console.log("Error:", error.message);
    }
}

main();