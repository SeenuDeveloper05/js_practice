/* function evenOdd(a){
     if(a%2==0){
      return"even number"
     }
     else {
      return" odd number"
     }
}
console.log(evenOdd(12)); */

/* function oddEven(a){
    if(a%2==0){
        return"Even number"
    }
    console.log("i am here")
    return"odd number"
    

}
let evenorOdd= oddEven;
console.log (evenorOdd(12)) */

//another way to assin func
/* let EvenorOdd=function(a){
    if(a%2==0){
        return"Even number"
    }
    console.log("i am here")
    return"odd number"
    
}
console.log(EvenorOdd(9)) */
//  way of writing arrow func
let oddorEven=(a)=> a%2==0?"even":"odd";
console.log(oddorEven(3))