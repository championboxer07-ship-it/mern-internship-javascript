// Module 10: Object Properties

const student = {
    name: "Arsath",
    age: 19
};

student.course = "Information Technology";
student.age = 20;

console.log("Updated Student:", student);

delete student.age;

console.log("After Deletion:", student);
console.log("Has Name:", "name" in student);