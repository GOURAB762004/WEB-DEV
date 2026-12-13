/*

let number = [1,2,3,4,5];
let maximum= Math.max(...number);
let minimum= Math.min(...number);
console.log(maximum);
console.log(minimum);

//Ans ->  5  1

*/
/*
let userName= "Coder Nakama";
//let letters= [...userName];
let letters= [...userName].join("_");
console.log(letters);

//  Ans -> C_o_d_e_r_ N_a_k_a_m_a


*/
/*

let furits=["Apple" ,"Banana"," Orange"];

let vagitables=["Potato","Tomato","Ladyfinger"];

let items=[...furits,...vagitables,"Egg","Milk","Bear"];
console.log(items);

*/

//REST OPREATOR

/*

function getfood(...foods){
    return foods;
}


let food1="Tomato";
let food2="potato";
let food3="carrot";
let food4="capsicum";
let food5="coliflower";

let foods= getfood(food1,food2,food3,food4,food5);
console.log(foods);

*/

function sum(...numbers){
    let result =0;
    for(let number of numbers){
        result+=number;
       
    }
    return result;
}

function avg(...numbers){
    let result =0;
    for(let number of numbers){
        result+=number;
       
    }
    return result/numbers.length;
}


 
 let sumofNum=sum(20,30,50);
 let avgofNum=avg(20,30,50,80,60,70);

 console.log(sumofNum);
 
 console.log(Math.floor(avgofNum));