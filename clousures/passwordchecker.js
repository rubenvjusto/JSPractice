/*
Exercise: Secret Password with Closures

Create a function called secretPassword that stores a password inside a closure. 
The function should return another function that can check if a given input matches 
the stored password.

Example:

const checkPassword = secretPassword("mySecret");

checkPassword("wrong");     // false
checkPassword("mySecret");  // true
*/

export function secretPassword(password){
    return function checkPassword (input){
        if (input === password) {
            return true;
        } else {
            return false;
        }
    }
}


const checkPassword = secretPassword("mySecret")
checkPassword("wrong");     // false
checkPassword("mySecret");  // true