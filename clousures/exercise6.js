/*
Exercise: Counter API with Closures

Create a function called createCounter that uses closures to keep track of a private counter variable.  
Instead of returning a single function, this time it should return an object with three methods:

- increment(): increases the counter by 1 and returns the new value
- decrement(): decreases the counter by 1 and returns the new value
- reset(): resets the counter back to 0 and returns the new value

Example:

const counter = createCounter();

counter.increment(); // 1
counter.increment(); // 2
counter.decrement(); // 1
counter.reset();     // 0
*/

export function createCounter() {
    let counter = 0;
    return  {
        increment: function increment(){
            return ++ counter;
        },
        decrement: function decrement(){
            return -- counter;
        },
        reset: function reset(){
            return counter = 0;
        },
    };
}

const counter = createCounter();
console.log(counter.increment()); // 1
console.log(counter.increment()); // 2
console.log(counter.decrement()); // 1
console.log(counter.reset());     // 0
