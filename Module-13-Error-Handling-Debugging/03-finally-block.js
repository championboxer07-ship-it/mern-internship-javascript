try {
    console.log("Executing try block");
    throw new Error("Something went wrong");
} catch (error) {
    console.log("Caught:", error.message);
} finally {
    console.log("Finally block always executes");
}