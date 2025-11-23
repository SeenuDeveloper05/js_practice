/* function Switch(op,a,b){
 return op(a,b)
}

let mul=(a,b)=>a*b;
let div=(a,b)=>a/b;
console.log(Switch(mul,2,3))
//call backs are basically pass a function to another function arguments */
/* let add=(a,b)=>(a+b)*5;
console.log(add(1,1))
 */

//Ojects
/*
we declare a  {} for objects
and inside we give the properties and value
it allow a keyword in a inside of objects
we give space of properties if we want to give space for 
properties we use String

*/
/* let Engineoption="petrol,diesel"
let car={
    name: 'nexon',
    brand:'tata',
    "drive Train":Engineoption+',ev',
    price: 15,
    onRoadPrice(price){
        return this.price+2;
    }
} */

//  console.log(car["drive Train"]);//we give a square bracket and inside we declare String for output name
//delete car.price// for delete 
// car['ModelYear'] =2024;// add new property and value
// car.name='thar'//change vlaue for property
// console.log(car.onRoadPrice(11))

// let user={
//     name:'seenu'
// }
// user.name='seenu s'
// console.log(user)
// delete user.name
// console.log(user)

// object reference in js
// in reference
/* let user={
    name:'seenu',
    age:21
}
console.log('age' in user)

// for(key in user){
//     console.log(user[key]) // it print the properites vlaue
// }
for(key in user){
    console.log(key +'-'+user[key]);// key-it show the properties name
}
  */ 
// value vs reference
/* let a={
    name:'seenu',
    age:23
}
let b=a;
console.log(a,b);
/* b={
    name:'kalathi',
    age:21
};
console.log(a,  b);// if we create a new object the values of a's object wont change */

/* b.name='kalathi';
console.log(a,b);  *//// it will not take the copy if we modify the b's value it will change a's vlaue also

//if use const we cant change the entier {}- objects,
//but in const we change the property's value that are inside the object

// garbage collection


/* console.log(typeof(null)); */


let students = [{name:"A",rollno:1,mark:45},{name:"B",rollno:2,mark:36},{name:"C",rollno:3,mark:75},{name:"D",rollno:4,mark:85}];
console.log(students);

let sorted = [...students].sort((a, b) => a.marks - b.marks);
console.log("\nSorted by Marks:", sorted);