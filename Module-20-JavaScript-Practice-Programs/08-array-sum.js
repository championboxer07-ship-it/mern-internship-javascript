function arraySum(numbers) {
    return numbers.reduce((total, number) => total + number, 0);
}

console.log(arraySum([10, 20, 30, 40]));