// Question 8 -- Parking Fee Calculator
const prompt = require('prompt-sync')();

let vehicleType=prompt("What type of vehicle? (motorcycle, car, suv, truck) : ");
let hours = parseInt(prompt("How many parked hours? "));

switch (vehicleType)
{
    case "motorcycle" :
        rate=2;
        break;
    case "car" :
        rate=3;
        break;
    case "suv" :
        rate=4;
        break;
    case "truck" :
        rate=5;
        break;
    default: rate="Invalid input.";
}
totalFee = (rate*hours);
console.log("Your " + vehicleType + " was parked for " + hours + " hours and the total fee for it is $" + totalFee + ".");
