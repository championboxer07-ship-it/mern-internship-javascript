// Practice: Counter using Closure

function createCounter() {
    let count = 0;

    return function() {
        count++;
        console.log("Count:", count);
    };
}

const counter = createCounter();

counter();
counter();
counter();