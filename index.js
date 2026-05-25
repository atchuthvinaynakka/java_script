var number=23;
var result=(number%2===0)?"Even":"Odd";
console.log(result);


var age=13;
var result=(age>=18)?"Major":"Minor";
console.log(result);

var score=96;
var result=(score>=90)?"A":(score >= 75) ? "B":(score >= 60) ? "C":(score >= 45) ? "D" : "F";
console.log("Grade:",result);


var tem=37;
var result=(tem>30)?"Hot":(tem>=20)?"Warm":(tem>=10)?"Cool":"Cold";
console.log("Temperature:",result);

var age=88;
var result=(age<=12)?"Child":(age<=19)?"Teen":(age<=64)?"Adult":"Senior" ;
console.log(result);