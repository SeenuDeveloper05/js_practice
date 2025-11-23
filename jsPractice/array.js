 const course=['python','dotnet','sequel','java'];
{
    console.log(course);
} 
 const user={
    name:'seenu',
    age:31,
    gender:'malenode'
};
console.log(user); 

// leap year
/* let year=2016;
if(year%4==0){
    if(year%100==0){
        if(year%400==0){
             console.log("leap year");
        }
        else{
             console.log("not a leap year");
        }
    }
    else{
       console.log("leap year") ;
    }

}
else{
    console.log("not a leap year");
}
 */
/* 
let name=['abc','def','ggg','yyt','rtre','were','ovo']
console.log(name.lenth-1) */
let fruits=['apple','banana','orange','carrot']
let value='';
for(let i=0;i<fruits.length;i++){
 if(i===fruits.length-1){
    value+=fruits[i];
 }
 else{
     value+=fruits[i]+'-'
 }
}
console.log(value)