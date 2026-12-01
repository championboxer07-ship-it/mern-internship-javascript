let count = 1;

const timer = setInterval(function() {
    console.log("Count:", count);

    count++;

    if (count > 5) {
        clearInterval(timer);
        console.log("Timer stopped");
    }
}, 1000);