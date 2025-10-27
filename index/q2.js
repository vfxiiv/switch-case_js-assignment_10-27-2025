// Question 2 -- Season Finder
const prompt = require('prompt-sync')();

let monthName=prompt("Enter a month, capitalize first letter. : ");

switch(monthName)
{
    case "January":
    case "December" :
    case "February" :
        console.log("Winter");
        break;
    case "March":
    case "April" :
    case "May" :
        console.log("Spring");
        break;
    case "June":
    case "July" :
    case "August" :
        console.log("Summer");
        break;
    case "September":
    case "October" :
    case "November" :
        console.log("Fall");
        break;

    default: "Invalid input." ;
}