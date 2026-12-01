try {
    console.log(unknownVariable);
} catch (error) {
    console.log("Error name:", error.name);
    console.log("Error message:", error.message);
}