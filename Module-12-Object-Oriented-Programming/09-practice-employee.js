class Employee {
    constructor(name, salary) {
        this.name = name;
        this.salary = salary;
    }

    displayDetails() {
        console.log("Employee:", this.name);
        console.log("Salary:", this.salary);
    }

    annualSalary() {
        return this.salary * 12;
    }
}

const employee = new Employee("Arsath", 25000);

employee.displayDetails();
console.log("Annual Salary:", employee.annualSalary());