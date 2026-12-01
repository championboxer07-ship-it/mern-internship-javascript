// Module 9: Basic Array Methods

const tools = ["Git", "VS Code"];

tools.push("Node");
tools.unshift("Chrome");

console.log("After Adding:", tools);

tools.pop();
tools.shift();

console.log("After Removing:", tools);
console.log("Length:", tools.length);
console.log("First Element:", tools[0]);