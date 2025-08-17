var a; // Declaration
var b = 'b' // Declaration and assignation
b = 'bb' // Reassign value 
var a = 'aa'; // redeclaration


var fruit = 'apple' // global
console.log(fruit);

function bestFruit() {
    console.log(fruit)
}
bestFruit(); 
// apple
// apple

// Explanation: In browsers a var declared in the global scope is automatically attached to the windows object. This is not true for let and const because they create global bindings, but don't get added to window. 

// The function does not declare its own fruit, so Js looks outward (scope chain). It finds fruit in the global scope and prints apple, that's why we get apple, apple

// Lets imagine that we redeclare fruit like this 
// var fruit = "banana"
// The log will print banana, that can cause name collisions. This is why we prefer to use let and const over var, so they respect the block scope, don't redeclare silently, and don't pollute the global object

