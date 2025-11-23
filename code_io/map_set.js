// map
/* 
a map is same as like a object but in the object the key must be in string
but in map we use all data types to map the value
*/
//Syntax
let map= new Map();

map.set(1,'Seenu')// this line is used to add the value in map
   .set(2,'Kalathi')
   .set(3,'ashok')

 //map.delete(2);
 //map.clear(); it vashout all the entrys
/* console.log(map.get(2)); // it used to display the element
console.log(map.has(2));// it will check  if the value is intialize or not
console.log(map.size);// it tell the size of map */
/* for(ch of map.values()){
    console.log(ch);
} */
// another way of execution;
/* for(key of map){
    console.log(key)
} */

    //set
    //basically we called a unique charcter called as a set in js
     /* let set= new Set();
     set.add('seenu')
        .add('kalathi')
        .add('Ashok')
        .add('seenu') */
       // set.delete('seenu')
    /*  console.log(set.has('seenu'));// in set  i wont store the same value in the set bracket
      // we can't add duplicate value in set. but it can allow different type of datatypes
      console.log(set.size);
      set.clear(); */
/*       for(key of set){
        console.log(key)
      } */

       /*  let num= new Set();
        num.add(9)
           .add(8)
           .add(6)
           .add(5)
           .add(1)
           .add(3)
           .add(1)
           .add(1)
           .add(1)
           .add(3)

    console.log(num); */

    // JSON - JavaScript Object Notation
    // basically josn mean it give data like object
  
/*     let ob={
      name:'seenu',
      age:21,
      salary:10000
    }
    console.log(JSON.stringify(user));// it is used to convert object to String or JSON  */
/* 
    let ob='{ "name":"seenu","age":"21","salary":"10000" }'
    console.log(JSON.parse(ob));//it will convert json  formate string to object  */
    //date and time
    let bday=new Date('2006-06-29');
    console.log(bday);
    console.log(bday.getMonth());//check month;
    console.log(bday.getDay());// it will get a day