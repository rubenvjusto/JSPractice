const myGlobal = 0;

function myFunction() {
    const myNumber = 1;
    console.log(myGlobal);

    function parent() { // funcion interna
        const inner = 2;
        console.log(myNumber, myGlobal);

        function child(){
            console.log(inner, myNumber, myGlobal)
        }

        return child();
    }

    return parent();
}

myFunction();

// 0 
// 1 0
// 2 1 0

// Explanation - this is a classic example os scope chainign and lexical scope in JavaScript.

// const myGlobal lives in the global scope and therefore is accessible anywhere in the file, unless shadowed by another variable with the same name

// myNumber is declared inside a function --> only available within this function (and any nested functions)

// console.log(myGlobal) looks outward and finds the global variable and prints 0 

// Inner exists only inside parent (and its child functions) But parent can still access myNumber from myFunction, myGlobal from the global scope, thus it prints 1 0. 

// Child has access to 

// its own scope (none new here)
// The parent scope (inner = 2)
// The myFunction scope (myNumber = 1)
// The global scope --> myGlobal = 0
// prints 2 1 0 

// Execution order
// runs myfunction 
// logs 0
// calls parent()
// logs 1 0 
// Calls child()
// Logs 2 1 0
// So final output is 
// 0 
// 1 0
// 2 1 0

// Key concepts that illustrates this 

// Lexical scope - a function remembers where it was declared, no where its called. Thats why child can see inner, my Number and myGlobal

// Scope chain - When Js can't find a vawriable in the current scope, it climbs updward 
// Child --> parent --> myFunction --> global

// Clousures - if you returned child instead of callign it, it woudl still remmeber all those variables

