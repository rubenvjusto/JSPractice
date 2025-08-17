/*
function moneyBox(coins){
    let savedCoins = 0;
    saveCoins += coins;
    console.log(`MoneyBox: $${savedCoins}`);
}

moneyBox(5); // moneyBox 5
moneyBox(5); // MoneyBox 5
*/


function moneyBox() {
    let saveCoins = 0;
    function countCoins(coins) {
        saveCoins += coins
        console.log(`MoneyBox: $${saveCoins}`)
    }
    return countCoins;
}

const myMoneyBox = moneyBox();
myMoneyBox(5);
myMoneyBox(5);
myMoneyBox(15); // 25

const moneyBoxAna = moneyBox();
moneyBoxAna(10);
moneyBoxAna(20);
moneyBoxAna(5); // 35

