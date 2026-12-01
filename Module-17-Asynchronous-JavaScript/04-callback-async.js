function getData(callback) {
    setTimeout(function() {
        callback("Data received successfully!");
    }, 2000);
}

console.log("Fetching data...");

getData(function(data) {
    console.log(data);
});