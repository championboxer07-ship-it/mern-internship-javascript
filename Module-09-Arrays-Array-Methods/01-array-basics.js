// Module 9: Array Basics

const skills = ["HTML", "CSS", "JavaScript", "React"];

console.log("All Skills:", skills);
console.log("First Skill:", skills[0]);
console.log("Second Skill:", skills[1]);
console.log("Last Skill:", skills[skills.length - 1]);
console.log("Array Length:", skills.length);

for (const skill of skills) {
    console.log(skill);
}