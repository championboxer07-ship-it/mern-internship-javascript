// Rest Parameters

function totalMarks(...marks) {
    return marks.reduce((sum, mark) => sum + mark, 0);
}

console.log("Total Marks:", totalMarks(80, 90, 85, 95));