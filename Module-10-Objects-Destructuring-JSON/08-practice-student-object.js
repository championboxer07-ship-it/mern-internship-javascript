// Practice: Student Object

const student = {
    name: "Arsath",
    rollNumber: 101,
    marks: [85, 90, 95],

    calculateTotal() {
        return this.marks.reduce((sum, mark) => sum + mark, 0);
    },

    calculateAverage() {
        return this.calculateTotal() / this.marks.length;
    }
};

console.log("Student:", student.name);
console.log("Roll Number:", student.rollNumber);
console.log("Total Marks:", student.calculateTotal());
console.log("Average:", student.calculateAverage());