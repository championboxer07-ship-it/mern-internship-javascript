// Optional Chaining

const student = {
    name: "Arsath",
    address: {
        city: "Chennai"
    }
};

console.log("Name:", student.name);
console.log("City:", student.address?.city);
console.log("Pincode:", student.address?.pincode);