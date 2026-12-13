// STATIC

/*
class MathUtil{
    static PI = 3.14159;
    static getDiameter(radius){
        return radius*2;
    }

    static getCircumference(radius){
        return 2* this.PI*radius;
    }

    static getArea(radius){
        return this.PI*radius*radius;
    }
}


console.log(MathUtil.PI);

console.log(MathUtil.getCircumference(7));

console.log(MathUtil.getDiameter(7));

console.log(MathUtil.getArea(7));

*/


class User{
    static userCount=0;
    constructor(username){
        this.username=username;
        User.userCount++;
    }

    sayHello(){
        console.log(`My user Name is ${this.username}`);
    }
}

const user1= new User("Gourab");
const user2= new User("Jatin");
const user3= new User("Soham");


console.log(user1.username);
console.log(user2.username);
console.log(user3.username);
console.log(User.userCount);
user1.sayHello();
