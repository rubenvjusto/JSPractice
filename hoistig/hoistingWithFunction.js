nameOfDog();

function nameOfDog() {
    console.log(`The best dog is${elmo}`);
}

var elmo = "Elmito";

// The best dog is undefined --> this happens because var comes to the top of the hoistig as var elmo = undefined, then function happens and finally the call of nameOfDog()

// 1) var elmo
// 2) function nameOfDog() {
    //console.log(`The best dog is${elmo}`);
//}
// 3) nameOfDog();

// If we remove var elmo(), we will get a reference error: elmo is not defined. 

