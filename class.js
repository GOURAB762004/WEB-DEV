/*
CLASS = (ES6 FREATURES) PROVIDES A MORE STRUCTURED AND CLEANER WAY TO WORK WITH 
        OBJECTS COMPARED TO TRADITIONAL CONSTRUCTOR FUNCTION 
        EX-> STATIC KEYWORD ,ENCAPSULATION ,INHERITANCE

*/


class product{
    constructor(name,price){
        this.name=name,
        this.price=price
    }

    displayProduct(){
        console.log(`Product :${this.name}`);
        console.log(`Price :${this.price}`);
    }
    calculateTotal(salesTax){
        return this.price+(this.price+salesTax);
    }
}

const salesTax=0.05;
const product1=new product("shirt",199.99);
const product2=new product("pant",229.99);
const product3=new product("t-shirt",79.99);
const product4=new product("jogars",109.99);


product1.displayProduct();

const total=product1.calculateTotal(salesTax);
console.log(`Total price (with Tax): ${total.toFixed(2)}`)