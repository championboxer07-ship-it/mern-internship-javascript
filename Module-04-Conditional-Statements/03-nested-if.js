// Module 4: Nested If Statement

let age = 20;
let hasID = true;

if (age >= 18) {
    if (hasID) {
        console.log("You are eligible to enter.");
    } else {
        console.log("Please bring your ID.");
    }
} else {
    console.log("You are not eligible to enter.");
}