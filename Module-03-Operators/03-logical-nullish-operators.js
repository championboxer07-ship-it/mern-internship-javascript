// Module 3: Logical and Nullish Operators

const marks = 72;
const attendance = 80;

console.log(marks >= 50 && attendance >= 75);
console.log(marks >= 90 || attendance >= 75);

const count = 0;

console.log(count || 10);
console.log(count ?? 10);