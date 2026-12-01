function calculateGrade(mark) {
    if (mark < 0 || mark > 100) return "Invalid mark";
    if (mark >= 90) return "A Grade";
    if (mark >= 80) return "B Grade";
    if (mark >= 70) return "C Grade";
    if (mark >= 50) return "Pass";

    return "Fail";
}

console.log(calculateGrade(95));
console.log(calculateGrade(75));
console.log(calculateGrade(40));