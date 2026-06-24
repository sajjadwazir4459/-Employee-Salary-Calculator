const employees = [
    { name: "Noorullah", salary: 50000 },
    { name: "Afnan", salary: 70000 },
    { name: "Sajjad", salary: 60000 }
];

employees.forEach(employee => {
    const newSalary = employee.salary * 1.10;
    console.log(`${employee.name}: ${newSalary}`);
});