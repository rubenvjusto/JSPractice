// Block Scope
function fruits() {
    if (true) { // this a block
        var fruit1 ='Apple'; // function scope
        let fruit2 = 'Kiwi'; // block scope
        const fruit3 = 'Banana'; // block scope
    }

    console.log(fruit1);
    console.log(fruit2);
    console.log(fruit3);
}

fruits();
// Apple
// Reference Error
// ... 

// Explanation - let and const are aggregated with ES6, and let and const they only have block scope while var have a function scope. To make it work I should move console.logs of fruit2 and fruit 3 inside the block, and then run it to get the result

//Kiwi
//Banana
//Apple