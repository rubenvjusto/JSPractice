// Reassignment and redeclarement with var

var firstName; // Declare --> saved as undefined
firstName = 'Oscar'; // Reassignment
console.log(firstName); // Oscar

var lastName = "David"; // Declare and assign
lastName = 'Ana'; // reassign
console.log(lastName) // Ana

var secondName = 'David'; // declare and assign
var secondName = 'Ana'; // reassign
console.log(secondName); // Ana

// Reassignment and redeclarement with let 

let fruit = 'Apple' // declare and assign
fruit = 'Kiwi' // reassign
console.log(fruit); // Identifier 'fruit' has already been declared

let fruit = 'Banana'; // cannot redeclare block scoped variable fruit with let


//Reassignment and redeclarement with const
const animal = 'dog'; //declare and assign
animal = 'cat'; // reassign is not possible
const animal = 'Snake'; // Cannot reassign and redeclare
console.log(animal); // TypeError: Assignment to constant variable

// With const we can mutate arrays
const vehicles = [];
vehicles.push("Ferrari");
console.log(vehicles); //Ferrari
vehicles.pop();
console.log(vehicles); // []


