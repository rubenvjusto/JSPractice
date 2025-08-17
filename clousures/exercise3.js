/*
Exercise: Multiplier with Closures

Create a function called multiplier that takes one number as input (the factor) 
and returns another function. 
The inner function should take another number and multiply it by the factor.

Example:

const timesTwo = multiplier(2);

timesTwo(5);  // 10
timesTwo(10); // 20

const timesFive = multiplier(5);

timesFive(3); // 15
*/

export function multiplier(factor) {
    return function (secondNum) {
        return factor * secondNum
    }
}

const timesTwo = multiplier(2);
console.log(timesTwo(5));  // 10
console.log(timesTwo(10)); // 20

const timesFive = multiplier(5);
console.log(timesFive(3));  // 15

