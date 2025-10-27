// Question 3 -- Movie Rating Guide
const prompt = require('prompt-sync')();
let movieName=prompt("What is the name of the movie? ");
let movieRating=prompt("What is the movie's age rating? (G, PG, PG-13, R, NC-17) : ");
let guideline=" ";

switch(movieRating)
{
    case "G" :
        guideline="Guideline: All ages admitted.";
    break;
    case "PG" :
        guideline="Guideline: Parental guidance suggested. ";
    break;
    case "PG-13" :
        guideline="Guideline: Parents strongly cautioned. Some material may be inappropriate for children under 13.";

    case "R" :
        guideline="Guideline: Nobody under 17 allowed without an adult present.";
    break;
            
        
    case "NC-17" :
        guideline="Guideline: No one 17 or younger allowed entry.";
    break;
    default: movieRating = "Invalid Input.";
}
console.log(movieName + "'s " + guideline);