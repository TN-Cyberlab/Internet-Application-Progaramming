let salary = Number(prompt("enter your initial earnings"))

if (salary < 20000)
{
    let s1 = salary + 0.05 * salary
    console.log("final salary for 5 % is ",s1)
}

if (salary >= 20000 && salary <= 50000)
{
    let s2 = salary + 0.1 * salary
    console.log("final salary for 10 % bonus is ", s2)
}

if (salary > 50000)
{
    let s3 = salary + 0.15 * salary
    console.log("final salary for 15 % bonus is ", s3)
}

  else {
         console.log("invalid input")
  }