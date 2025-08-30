//looping through an array of objects

//this is made up of 3 objects with the same structure, name, salary and department
const employees = [
  { name: "John Doe", salary: 6000, department: "marketing" },
  {
    name: "Alice Cooper",
    salary: 1200,
    department: "accounting",
  },
  {
    name: "Esther Violet",
    salary: 4500,
    department: "logistics",
  },
];

//loop
for (employee of employees) {
  console.log(employees);
}

//each employees name
for (employee of employees) {
  console.log(employee.name);
}

//for each employees salary
for (employee of employees) {
  console.log(employee.salary);
}


//calculate the avg salary of the three employees
let totalSalary = 0;

for(employee of employees){
    totalSalary = totalSalary + employee.salary

}

console.log(totalSalary);

//variable for avg
const avgSalary = totalSalary /employees.length;

console.log(avgSalary);

//check for highest salary
//check for the longest name
// find what projects they have worked on


