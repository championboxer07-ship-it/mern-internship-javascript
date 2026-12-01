// Module 9: Splice and Slice

const tools = ["Git", "VS Code", "Node", "React"];

console.log("Original:", tools);

const selected = tools.slice(1, 3);
console.log("Slice Result:", selected);

tools.splice(1, 1, "Postman");
console.log("Splice Result:", tools);