// Question 7 -- Currency Converter
const prompt = require ('prompt-sync')();
let amountUSD= parseInt(prompt("What is the amount in USD? "));
let targetCurrency=prompt("What is the target currency? (EUR, GBP, JPY, AUD) : ");
rate=0;

switch (targetCurrency)
{
    case "EUR" :
        rate=0.93;
        symbol="€";
        break;
    case "GBP" :
        rate=0.80;
        symbol="£";
        break;
    case "JPY" :
        rate=150.20;
        symbol="¥";
        break;
    case "AUD" :
        rate=1.52;
        symbol="A$";
        break;
    default: rate="Invalid input.";
}
convertedAmount=(amountUSD * rate);
console.log("Your original amount in usd is " + amountUSD + " and your converted amount is " + symbol + convertedAmount );