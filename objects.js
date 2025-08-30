const employee = {
  firstName: "Atinad",
  lastName: "Hugo",
  jobTitle: "CEO",
  salary: 1000000000,
  currentProjects: ["AtiFrench", "Love as a Verb", "Digital Bootcamp"],
};

console.log(employee["lastName"]);

console.log(employee.firstName);

//Replace something
employee.firstName = "Danie";

console.log(employee.firstName);

//others things that can be done
console.log(employee.firstName.toUpperCase());

//since currentProject is an array it can be called as
console.log(employee.currentProjects[2]);

console.log(employee.currentProjects[0]);

const recipe = {
  title: "Omelette",
  ingredients: ["eggs", "water", "salt"],
  steps: ["whisk", " stir fry"],
};

//take all the ingredients and list out of screen

const england = {
  population: 60000,
  capital: {
    name: "London",
    population: 10000,
  },
};

const wedding = {
  bride: "Anisa",
  totalNumber: 600,
  groomsFamily: {
    father: "Max",
    mother: "Aunty Lizzy",
  },
};

//assign a new value
employee.department = "engineering";

console.log(employee);

employee.experience = 2;
console.log(employee);

//other methods
//.keys
console.log(Object.keys(employee));


//prints values
console.log(Object.values(employee))




//looping through an array of objects


