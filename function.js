
/*
const hello=function(){
    console.log("Hello");
}

hello();

*/
/*
setTimeout(function(){
    console.log("hello");
    
},3000);
*/
/*
const numbers=[1,2,3,4,5,6];
const Squares= numbers.map(square);
console.log(Squares);

function square(element){
    return Math.pow(element,2);
}
    */
const numbers=[1,2,3,4,5,6];
const Squares= numbers.map(function(element){
    return Math.pow(element,2);
});
//console.log(Squares);



const cubes=numbers.map(function(element){
    return Math.pow(element,3);
});

//console.log(cubes);

const even=numbers.filter(function(element){
   
    return element%2==0;
});

//console.log(even);

const odd=numbers.filter(function(element){
   
    return element%2!=0;
});
//console.log(odd);

const total= numbers.reduce(function(accumalator,element){
  return accumalator+element;
});

console.log(total);