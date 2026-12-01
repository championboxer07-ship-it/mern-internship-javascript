// Practice: Remove Duplicate Values

const numbers = [10, 20, 10, 30, 20, 40, 30];

const uniqueNumbers = [...new Set(numbers)];

console.log("Original Array:", numbers);
console.log("Unique Array:", uniqueNumbers);