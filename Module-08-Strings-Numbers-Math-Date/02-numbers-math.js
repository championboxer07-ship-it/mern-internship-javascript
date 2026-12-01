// Module 8: Numbers and Math

console.log("Round:", Math.round(4.6));
console.log("Floor:", Math.floor(4.6));
console.log("Ceil:", Math.ceil(4.2));

console.log("Maximum:", Math.max(3, 9, 1));
console.log("Minimum:", Math.min(3, 9, 1));

console.log("Absolute:", Math.abs(-7));
console.log("Square Root:", Math.sqrt(81));
console.log("Power:", Math.pow(2, 4));

console.log("Is Integer:", Number.isInteger(5));
console.log("Is NaN:", Number.isNaN(Number("x")));

console.log("Indian Number Format:", (1234567.5).toLocaleString("en-IN"));

const dice = Math.floor(Math.random() * 6) + 1;
console.log("Dice Result:", dice);