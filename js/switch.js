let score = Number(prompt("enter your marks"))

switch (true)                                                                   // true is used to evaluate the condition in switch statement
{

  case  score <= 100 && score >= 80 :                                           // colon at end of case statement
       console.log("your grade is A" + "\n remarks : excellent")
       break;
       
   case score <= 79 && score >= 70 :
       console.log("your grade is B" + "\n remarks : very good")
       break;
  
  case  score <= 69 && score >= 60 :
       console.log("your grade is C" + "\n remarks : good")
       break;         
  
  case  score <= 59 && score >= 50 :
       console.log("your grade is D" + "\n remarks : pass")
       break;
       
  case  score <= 49 && score >= 40 :
       console.log("your grade is E" + "\n remarks : fail")
       break;     
       
     default :  console.log("invalid input")  
     
}                                                                             // can run this code by linking js file to html file and open in browser