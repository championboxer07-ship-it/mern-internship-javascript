// Module 10: JSON Methods

const student = {
    name: "Arsath",
    age: 19,
    course: "IT"
};

const jsonData = JSON.stringify(student);

console.log("JSON String:", jsonData);

const convertedObject = JSON.parse(jsonData);

console.log("JavaScript Object:", convertedObject);
console.log("Student Name:", convertedObject.name);