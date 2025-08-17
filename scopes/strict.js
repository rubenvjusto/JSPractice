pi = 3.1416;
console.log(pi);
// By default JS did var pi --> default and pi = 3.1416.
// However, if we use the strict mode;

'use strict';
pi = 3.1416;
console.log(pi); // Reference Error --> pi is not designed

// Example 2 

function myFunction() {
    'use strict'
    return pi = 3.1416;
}

console.log(myFunction) // Reference Error --> pi is not designed