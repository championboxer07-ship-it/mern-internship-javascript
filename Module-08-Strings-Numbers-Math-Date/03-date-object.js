// Module 8: Date Object

const start = new Date(2026, 0, 15);
const end = new Date(2026, 0, 30);

console.log("Year:", start.getFullYear());
console.log("Month:", start.getMonth());
console.log("Date:", start.getDate());

console.log("Full Date:", start.toDateString());

const days = (end - start) / (1000 * 60 * 60 * 24);

console.log("Days Between:", days);