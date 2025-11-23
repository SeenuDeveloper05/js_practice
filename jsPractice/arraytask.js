const list=['demo',false,'content',45,99,2.5,true,45,'task','false']
const li1=[1,2,3,4,5]
//1.remove duplicate value
/*    const duplicate=[...new Set(list)]
   console.log(duplicate)
/* list.splice(3,0,"newvalue1","newvalue2")
console.log(list) */
/* const mergelist=list.concat(li1);
console.log(mergelist)

list.pop()
console.log(list)  */
/* list.unshift(2459)
console.log(list) */
/* 
let numbers=list.filter(items =>typeof items==="number")
console.log(numbers) */

/* let numbers=[10,20,30,40,50]
let Result=[];
for(let i=0;i<numbers.length;i++){
    if(numbers[i]!==30){
        Result.push(numbers[i]);
    }
}
  console.log(Result) */

  //reverse string
/*   function reverseString(str){
    for(let i=str.length-1;i>=0;i--){
          
        console.log(str[i])
    }
  }
  reverseString('ashok') */
 
/*    function ispalindrome(str){
      num=str.toString();
    let reversed="";
   for(let i=num.length-1;i>=0;i--){

        reversed+=num[i]
   }   
          if(num===reversed){
            console.log(str+' '+'palindrome')
        }
        else{
            console.log(str+' '+'not palindrome')
        }
  
  }
  ispalindrome(231) 
 */

 function factorial(n){
    let ans=1;
    for(let i=1;i<=n;i++){
    ans=ans*i
    }
    return ans
}
console.log("the factorial of",factorial(5)) 

