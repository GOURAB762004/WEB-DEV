
const person={
   firstname: "gourab",
   lastname:"rajak",
   favFood:"Butter chicken",
    age:21,
    isEmployed:true,

    sayHello: function(){ console.log(`Hi ia am ${this.firstname} and Favourite Food is ${this.favFood}`)},
    
}
/*
console.log(person.firstname);
console.log(person.lastname);
console.log(person.age);
console.log(person.isEmployed);
*/
/*
for (const key in person) {
   console.log(`${key}: ${person[key]}`)
}
*/


person.sayHello();