// Question 4 -- Programming Language
const prompt=require('prompt-sync')();
let fileExtension=prompt("Please input a file extension name (.js, .py, .java, .cpp, .html) : ");
let programmingLang=" ";

switch(fileExtension)
{
    case ".js" :
    programmingLang="JavaScript";
    break;
    case ".py" :
    programmingLang="Python";
    break;
    case ".java" :
    programmingLang="Java";
    break;
    case ".cpp" :
    programmingLang="C++";
    break;
    case ".html" :
    programmingLang="HTML/Hypertext Markup Language";
    break;
    default: fileExtension="Invalid Input.";

}

console.log("That file uses " + programmingLang + ".");
