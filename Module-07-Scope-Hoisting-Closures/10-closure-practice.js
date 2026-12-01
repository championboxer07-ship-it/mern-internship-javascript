// Practice: Create a Greeting using Closure

function createGreeting(name) {
    return function() {
        console.log("Welcome", name);
    };
}

const greeting = createGreeting("Arsath");

greeting();