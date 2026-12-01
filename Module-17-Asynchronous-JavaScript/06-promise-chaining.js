Promise.resolve(10)
    .then(function(number) {
        console.log("First:", number);
        return number * 2;
    })
    .then(function(number) {
        console.log("Second:", number);
        return number + 5;
    })
    .then(function(number) {
        console.log("Final:", number);
    })
    .catch(function(error) {
        console.log("Error:", error);
    });