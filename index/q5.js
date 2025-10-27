// Question 5 -- Salary Bonus Calculator
const prompt = require('prompt-sync')();
let employeeLevel=prompt("What is your employee level? (junior, mid, senior, or lead) : ");
let baseSalary=parseInt(prompt("What is your base salary? "));
bonusPercentage = 0;

switch(employeeLevel)
{
    case "junior" :
        bonusPercentage=0.05;
        break;
    case "mid" :
        bonusPercentage=0.10;
        break;
    case "senior" :
        bonusPercentage=0.15;
        break;
    case "lead" :
        bonusPercentage=0.20;
        break;
    default: bonusPercentage="Invalid Input.";
}
bonus= (baseSalary * bonusPercentage);
totalSalary=(baseSalary + bonus);
console.log( "Your employee level is " + employeeLevel +", your base salary is "+ baseSalary+ ", your bonus amount is "+ bonus + ", and your total salary is " + totalSalary + ".");