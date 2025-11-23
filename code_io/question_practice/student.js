let students=[
    {name:"seenu",rollnum:12,marks:85},
     {name:"kalathi",rollnum:15,marks:90},
     {name:"ashok",rollnum:25,marks:75},
     {name:"asrin",rollnum:15,marks:70},
     {name:"vishwa",rollnum:18,marks:40}
];

console.log("All students")
let element=students.forEach(s=>console.log(s));
console.log(element);

let passed=students.filter(s=>s.marks>40);
console.log(passed);

let total= students.reduce((sum,s)=>sum+s.marks,0);
let avg= total/students.length;
console.log(total);
console.log(avg);

let sorted= students.sort((a,b)=>b.marks - a.marks);
console.log(sorted);
