// Module 7: Closures

function outerFunction() {
    let message = "Hello from Outer Function";

    function innerFunction() {
        console.log(message);
    }

    return innerFunction;
}

const result = outerFunction();
result();