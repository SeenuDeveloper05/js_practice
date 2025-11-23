/* function User(){// constructor is also a function. in constructor the declaration name will satrt with th uppercase letter
  this. name='seenu'
} */

/*   function Code(a,b){
    this.oper1=a;
    this.oper2=b;
    this.add=function(c){
        d=(a+b)*c;
        return d;
    }
  }
  let math= new Code(10,10);
  console.log(math.add(3)); */

  //Array
   //let veg = new Array();// one type of declaration of array
   
  /*  for(let i=0;i<veg.length;i++){
    console.log(veg[i]);
   } */
/*   veg[3]='beens';// add the value in array
  veg.push('ladiesfinger')// push add the item into end of the array
  veg.unshift('tomato')//unshift add the value to the front of the array
  veg.pop();// it remove the last element
  veg.shift();//it remove the first element
console.log(veg);// in array we can store the object,function inside  the array.
 */
/* for(vege of veg){
    console.log(vege)
} */// efficent way
/* let veg =['carrot','beetroot','brinjal']
for( vegetables in veg ){
    console.log(veg[vegetables]);
} */// not efficent way
 let mat=[
    [1,2,3],
    [4,5,6],
    [7,8,9]
 ]
 for(let i=0;i<mat.length;i++){
  for(let j=0;j<mat[i].length;j++){
     
     console.log(mat[i][j])
  }
  console.log(" ")
 }