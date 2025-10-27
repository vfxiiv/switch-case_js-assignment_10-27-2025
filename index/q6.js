// Question 6 -- Shipping Cost Calculator (Using Pounds)
const prompt=require('prompt-sync')();
let shippingZone=prompt("What's the shipping zone? (local, regional, national, or international) : ");
let weight=parseInt(prompt("What's the package weight? (pounds) : "));

switch(shippingZone)
{
    case "local" :
        rate=2.50;
        break;
    case "regional" :
        rate=3.50;
        break;
    case "national" :
        rate=5.00;
        break;
    case "international" :
        rate=10.00;
        break;
    default : rate="Invalid input";
}
totalCost = (weight * rate);
console.log("Your shipping zone is " + shippingZone + ", the package weight is " + weight + ", the rate per pound is " + rate + ", and your total cost is " + totalCost + ".");
