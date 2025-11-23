// recursive function
 // this fun will call itself repeteadly
 //-base case
 //-updated  statement
 //-recursive call

/*  function factorial(n){

    if(n==0){
        return 1
    }
     
    return n* factorial(n-1)//-update statement

 }
 console.log(factorial(5)) */

  function factorial(n){

    if(n==0){
        return 0
    }
     
    return n+ factorial(n-1)//-update statement

 }
 console.log(factorial(5))
