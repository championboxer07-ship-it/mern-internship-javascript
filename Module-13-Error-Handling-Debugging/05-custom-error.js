class InvalidAgeError extends Error {
    constructor(message) {
        super(message);
        this.name = "InvalidAgeError";
    }
}

function register(age) {
    if (age < 18) {
        throw new InvalidAgeError("Invalid age for registration");
    }

    console.log("Registration successful");
}

try {
    register(17);
} catch (error) {
    console.log(error.name + ":", error.message);
}