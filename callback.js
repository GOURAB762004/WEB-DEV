/*
hello();
goodbye();

function hello(){
setTimeout(function(){console.log("Hello!");
    
},3000);
 }

function goodbye(){
    console.log("Goodbye!");
    
}
    */

/*
hello(wait);
function hello(callback){
    console.log("Hello!");
    callback();
}

function leave(){
    console.log("Leave!");
}

function wait(){
    console.log("Wait!!");
}

function goodbye(){
    console.log("Goodbye!");
    
}

*/
sum(displayConsole,1,2);

function sum(callback,x,y){
    let result=x+y;
    callback(result);
}

function displayConsole(result){
    console.log(result);
    
}