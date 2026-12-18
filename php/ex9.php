<?php

$marks = readline("enter ur marks");

switch(true)
{
  case ($marks>70) :
    echo "grade A";
     break;
  
  
  case ($marks < 70 && $marks >= 60) :
  
    echo "grade B";
     break;
     
     case ($marks < 60 && $marks >= 50) :
  
    echo "grade C";
     break;
  
  
  case ($marks < 50) :
  
    echo "failed";
     break;
  
  
     default :
       echo "invalid entry";  
       
}

?>