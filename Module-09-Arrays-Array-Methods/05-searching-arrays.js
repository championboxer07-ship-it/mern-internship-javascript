// Module 9: Searching Arrays

const nums = [40, 5, 100, 25];

console.log("First number above 30:", nums.find(n => n > 30));

console.log("Index of 100:", nums.findIndex(n => n === 100));

console.log("Any number above 90:", nums.some(n => n > 90));

console.log("Every number above 10:", nums.every(n => n > 10));

console.log("Includes 25:", nums.includes(25));

console.log("Joined:", nums.join(" | "));