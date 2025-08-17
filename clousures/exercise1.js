/*
Exercise: Sum with Closures

In this challenge, you will receive two random numbers as parameters.

Using closures, you must create a function that can first be called 
with a single number, and then called again sequentially to complete 
the sum with the next number.

The solution must also handle the case when the second number is not 
provided, in which case it should just return the first number.

Examples:

Input:
sumWithClosure(2)(3);
Output:
5

Input:
sumWithClosure(90)();
Output:
90
*/

export function sumWithClosure(firstNum) {
  return function (secondNum) {
    if (secondNum === undefined) {
      return firstNum;
    }
    return firstNum + secondNum;
  }
}

// First num becomes 2 
// The function returns another function
// The function remembers the value of firstNum thanks to clousures
// If the value of second Num is undefined, we return the value of first Num, and if not the sum of both values