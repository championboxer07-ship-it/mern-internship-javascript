// Module 9: Sorting Arrays

const nums = [40, 5, 100, 25];

console.log("Original:", nums);

console.log("Text Sorting:", [...nums].sort());

console.log("Ascending:", [...nums].sort((a, b) => a - b));

console.log("Descending:", [...nums].sort((a, b) => b - a));

console.log("Reversed:", [...nums].reverse());