// Module 8: String Methods

const text = " Full Stack Developer ";
const clean = text.trim();

console.log("Original:", text);
console.log("Clean:", clean);
console.log("Length:", clean.length);
console.log("Uppercase:", clean.toUpperCase());
console.log("Lowercase:", clean.toLowerCase());
console.log("Includes Stack:", clean.includes("Stack"));
console.log("Index of Stack:", clean.indexOf("Stack"));
console.log("Slice:", clean.slice(0, 4));
console.log("Replace:", clean.replace("Developer", "Intern"));
console.log("Split:", clean.split(" "));
console.log("Padding:", "7".padStart(3, "0"));