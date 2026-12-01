try {
    let result = undefinedVariable;
    console.log(result);
} catch (error) {
    console.log("Something went wrong!");
    console.log(error.message);
}