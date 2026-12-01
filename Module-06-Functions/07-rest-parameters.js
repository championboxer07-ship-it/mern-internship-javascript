// Module 6: Rest Parameters

function calculateSum(...numbers) {
    let sum = 0;

    for (let number of numbers) {
        sum += number;
    }

    return sum;
}

console.log("Total:", calculateSum(10, 20, 30, 40));