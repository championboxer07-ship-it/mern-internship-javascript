// Practice: Student Marks Analysis

const marks = [85, 45, 92, 67, 38, 76];

const passed = marks.filter(mark => mark >= 50);

const total = marks.reduce((sum, mark) => sum + mark, 0);

const average = total / marks.length;

const highest = Math.max(...marks);

console.log("All Marks:", marks);
console.log("Passed Marks:", passed);
console.log("Total Marks:", total);
console.log("Average:", average.toFixed(2));
console.log("Highest Mark:", highest);