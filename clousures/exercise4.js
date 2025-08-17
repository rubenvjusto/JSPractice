// Syntax, example 4.1

function greeting() {
    let username = 'Oscar';
    function displayUserName() {
        return `Hello ${username}`;
    }
    return displayUserName;
}

const g = greeting();
console.log(g); // We return the function
console.log(g()) // We return the value of the function

// Function displayUserName
// Hello Oscar
