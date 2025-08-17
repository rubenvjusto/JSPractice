function greeting() {
    let userName = 'Ana';
    console.log(userName);

if (userName === 'Ana') {
    console.log(`Hello ${userName}`)
}
}

greeting();
// Anna
// Hello Anna

console.log(userName); //Reference Error: userName is not defined

// Explanation: inside the function we declare a block scoped variable that only exists inside the function. If we print userName offside of the function, we will see a referenceError because userName is not define din the global Scope. It only existed inside the function greeting().