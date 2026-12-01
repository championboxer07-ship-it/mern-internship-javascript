// Module 6: Callback Function

function greet(name, callback) {
    console.log("Hello", name);
    callback();
}

function welcomeMessage() {
    console.log("Welcome to APK Infotech Internship!");
}

greet("Arsath", welcomeMessage);