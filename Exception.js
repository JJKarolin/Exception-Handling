// try...catch
try
{
    let num = 4 + 7;
    console.log(num);
    let result = num1;
    console.log(`The Result ${result}`);
}
catch(error)
{
    console.log("Somthing went Wrong",error.message)
}
// finally Block
try
{
    console.log("Start");
    throw new Error("UnExpected Issue");
}
catch(err)
{
    console.log(err.message)
}
finally
{
    console.log("Always run")
}
// Custom Errors
function div(a,b)
{
  if(b === 0)
  {
    throw new Error("Division by zero not allowed!")
  }
  return a / b
}
try
{
    console.log(div(5,0));
}
catch(Err)
{
    console.log(Err.message)
}