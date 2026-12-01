async function greet() {
    return "Hello from async function!";
}

greet().then(function(message) {
    console.log(message);
});