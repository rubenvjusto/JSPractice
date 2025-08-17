/*
Exercise 1: Counter with Closures

Create a function called createCounter that returns another function. 
Each time the inner function is called, it should increase the counter by 1 and return the current count.

Example:

const counter = createCounter();

counter(); // 1
counter(); // 2
counter(); // 3
*/

export function createCounter() {
    let counter = 0

    return function () {
        counter ++
        return counter
    };

}

// Example usage
const counter1 = createCounter();
console.log(counter1()); // 1
console.log(counter1()); // 2
console.log(counter1()); // 3

const counter2 = createCounter();
console.log(counter2()); // 1 (independent from counter1)

