// Module 10: Object Methods

const student = {
    name: "Arsath",
    course: "IT",

    introduce() {
        return `My name is ${this.name} and I study ${this.course}.`;
    }
};

console.log(student.introduce());