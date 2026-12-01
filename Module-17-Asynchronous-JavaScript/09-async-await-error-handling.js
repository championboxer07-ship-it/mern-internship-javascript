function checkResult() {
    return new Promise(function(resolve, reject) {
        const success = false;

        if (success) {
            resolve("Success!");
        } else {
            reject(new Error("Something went wrong"));
        }
    });
}

async function displayResult() {
    try {
        const result = await checkResult();
        console.log(result);
    } catch (error) {
        console.log("Error:", error.message);
    }
}

displayResult();