
/*
const hello = function(){
  console.log("hello");
}

hello();

*/
/*
const hello = (name,age)=> {console.log(`Hello ${name}`)
                            console.log(`You are ${age} years old`) 

                                                                    };

hello("Gourab Rajak",21);

*/

/*

setTimeout(function(){
    console.log("hello");
    
},3000);

*/
/*
setTimeout(()=> console.log("Hello"),3000);

*/

const numbers=[1,2,3,4,5,6];

const square= numbers.map((element)=>{
 return Math.pow(element,2);
});

const cube= numbers.map((element)=>{
    return Math.pow(element,3);
   });
   
//console.log(square);
//console.log(cube);

const evens= numbers.filter((element)=>{
    return element%2===0;
   });
   
   //console.log(evens);

   const odds= numbers.filter((element)=>{
    return element%2!==0;
   });
   
   //console.log(odds);

   const Totals= numbers.reduce((accumalator,element)=>{
    return accumalator+element;
   });
   
   console.log(Totals);
