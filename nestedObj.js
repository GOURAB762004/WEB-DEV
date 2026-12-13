/*
const person={
fullName:"Gourab Rajak",
age:30,
isStudent:true,
hobbies:["coding","Watchig Anime","Cooking"],
adress:{
    street: "Rajak Para, Lachmanpur",
    city:"Asansol",
    country:"India"
}
}

console.log(person.fullName);
console.log(person.age);
console.log(person.isStudent);
console.log(person.hobbies[2]);
console.log(person.adress.street);


for(const property in person.adress){
    console.log(person.adress[property]);
}

*/
/*
class Person{
    constructor(name,age,...address){
        this.name=name;
        this.age=age;
        this.address=new Address(...address);
    }
}

class Address{
    constructor(street,city,country){
        this.street=street;
        this.city=city;
        this.country=country;
    }
}

const person1= new Person("Gourab Rajak",20,
                   "Rajak Para, Lachmanpur",
                   "Asansol",
                   "India");
const person2= new Person("Jatin Majee",21,
                    "Rajak Para, Lachmanpur",
                    "Asansol",
                    "India");
const person3= new Person("Sandeep Rajak",19,
                        "Rajak Para, Lachmanpur",
                        "Asansol",
                        "India");

console.log(person3.name);

*/
/*

const cards=['A',2,3,4,5,6,7,8,9,10,'J','Q','K'];

shuffle(cards);
console.log(cards);

function shuffle(array){
    for(let i=array.length-1;i>0;i--){
        const random =Math.floor( Math.random()*(i+1));

        [array[i],array[random]]=[array[random],array[i]];
    }
}

*/