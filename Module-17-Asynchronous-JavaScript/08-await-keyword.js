function getData() {
    return new Promise(function(resolve) {
        setTimeout(function() {
            resolve("Data loaded successfully!");
        }, 2000);
    });
}

async function displayData() {
    console.log("Loading...");

    const result = await getData();

    console.log(result);
}

displayData();