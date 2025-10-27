// Question 10 -- Gym Membership Duration Calculator
const prompt = require('prompt-sync')();

let months=prompt("What plan type? (monthly, quarterly, semi-annual, annual) : ");
let monthlyRate=parseInt(prompt("What monthly rate? (ex. 40) : "));
monthCount=0;
discount=0;

switch(months)
{
    case "monthly" :
        monthCount=1;
       discount=0;
       break;
    case "quarterly" :
        monthCount=3;
        discount=0.05;
        break;
    case "semi-annual" :
        monthCount=6;
        discount=0.10;
        break;
    case "annual" : 
        monthCount=12;
        discount=0.20;
        break;
    default: discount= "invalid input.";
    

}
originalCost=(monthCount*monthlyRate);
discountAmount=(originalCost*discount);
finalCost=(originalCost-discountAmount);
console.log("Your " + months + " plan type's original price is $" + originalCost + ", your discount amount is $" + discountAmount + ", making your final cost $" + finalCost + ".");
