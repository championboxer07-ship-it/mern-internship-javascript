function validateNumber(number) {
    if (typeof number !== "number" || Number.isNaN(number)) {
        throw new Error("Please enter a valid number");
    }

    return "Valid number: " + number;
}

try {
    console.log(validateNumber(25));
    console.log(validateNumber("hello"));
} catch (error) {
    console.log("Validation Error:", error.message);
}