// Question 9 -- Temperature Converter with Operations
const prompt = require('prompt-sync')();

let temp=parseInt(prompt("Please give a temperature value : "));
let conversionType=prompt("What conversion type? (C2F or F2C) : ");

switch(conversionType)
{
    case "C2F" :
        result = ((temp*9/5)+32);
        break;
     case "F2C" :
        result = ((temp-32)*(5/9));
        break;
    default: result = "Invalid input.";
    
    
}
console.log("Your input was " + temp + " and your converted temperature is " + result + ".");