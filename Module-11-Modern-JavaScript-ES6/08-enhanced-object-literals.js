// Enhanced Object Literals

const name = "Arsath";
const course = "Information Technology";

const student = {
    name,
    course,
    introduce() {
        console.log(`I am ${this.name}, studying ${this.course}.`);
    }
};

console.log(student);
student.introduce();