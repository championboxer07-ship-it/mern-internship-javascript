// Module 10: Spread Operator

const student = {
    name: "Arsath",
    course: "IT"
};

const updatedStudent = {
    ...student,
    age: 19,
    college: "Sri Sairam Engineering College"
};

console.log("Original:", student);
console.log("Updated:", updatedStudent);