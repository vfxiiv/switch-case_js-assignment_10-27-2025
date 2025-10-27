// Question 1 -- Coffee Size Pricing
const prompt=require('prompt-sync')();

let coffeeSize=prompt("Coffee size? (small, medium, large, or xlarge) : ");
let price=0;

switch(coffeeSize)
{
    case "small" :
        price=2.50;
        break;
    case "medium" :
        price=3.50;
        break;
    case "large" :
        price=4.25;
        break;
    case "xlarge" :
        price=5;
        break;
    default:
        price="invalid";
}
console.log("Your total for a " + coffeeSize + " is $" + price);

