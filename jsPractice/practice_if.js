 //password
let p= "seenu";
let cp="senu";
if(p='seenu'&&cp=="seenu"){
    console.log("correct password")
}
else{
     console.log("wrong password")
}
//even or odd
let num=12;
if(num%2==0){
    console.log("even")
}
else{
     console.log("odd")
}
// name
let print='123';
let r='str';
if(print=='123666'&& r=='str'){
     console.log("it will print");
}
else{
    console.log("it will not print");
} 

    //conditional statements
    /* 
    for loop
    while loop
    do-while lopp

    looping:iteration(continous execution)
    //for(value initialization;test condition;++/--)
    */
   let n=10;
   for(let i=1;i<=n;i++)
    {
     console.log(i)
   } 
   // print reverse of forloop 10 to 0
   // print reverse of foor loop string name="artificial"
   // print reverse of naturals number 50 to 100 in for loop

    str='javascript'
   for(let i=0;i<str.length;i++)
   {
    console.log(str[i]);
   } 

/*     const course=['py','java','php','css','html','sql'];
    for(let j=0;j<course.length;j++)
    {
      console.log(course[j]);
    } */

// hetrogeneous: different type of data types used in square bracket
// homogenous:same type of data type in square bracket

/*   const hetro=['py',123,'java',32,34,'sql'];
  for(let i=0;i<hetro.length-1;i--){
    console.log(hetro[i]);
  } */

    //Switch Statement
    /* 
    
    */
    
   let day=2;
    switch(day)
    {
    case 1:
      console.log('today is monday')
      break;
      case 2:
      console.log('today is tuesday')
      break;
      case 3:
      console.log('today is wednesday')
      break;
      case 4:
      console.log('today is thursday')
      break;
      case 5:
      console.log('today is friday')
      break;
      case 6:
      console.log('today is saturday')
      break;
      case 7:
      console.log('today is sunday')
      break;
    } 

    /*   let grade='B';
      switch(grade){
        case 'A':
          console.log("Grade of A is A+")
          break;
        case 'B':
          console.log("Grade of B is A")
          break;
        case 'C':
           console.log("Grade of C is B")
           break;
        case 'D':
           console.log("Grade of D is C")
          default:
             console.log("Invali Grade")
      } */
     // other way to excute a switch statement
     let day='friday';
     let message;
     switch(day){
          case 'monday':
            message='first day of week';
            break;
          case 'tuesday':
            message="day 2 of week";
            break;

           case 'wednesday':
            message="day 3 of week";
            break;
          case 'friday':
            message="happy week end";
            break;
            default:
              message="Invalid day"

     }
     console.log(message)  
     /* 
     A while loop means a conditon is intially evoluated before the each iteration of the loop it may execute till infinite
     number of time until the statement get false
     */
    // while(conditron){
// block staement
  //  }
  let n=1;
  while(n<=10){
    console.log(n)
    n++;
  } 

    // function
    
/*     it is a block of code
    which is going to perform a specific task
    when an event triggers.
    a function performs meaningful task or an action when it is called

    a function is consist of with parameters and without parameters
    with parameter call by value
    without parameter call by reference

    syntax for declaring a function:
    function functionname
    {
    block of code
    }
    function call()
     */
    
    function msg(){
    alert("welcome to functions")
   }
   msg()  

   function status (from,to){
    alert('print start'+' '+from+' '+'to'+' '+to);
   }
   status('chennai','banglore');
   status('london','switzerland'); 
  
  
