
let minNum=1;
let maxNum=100;
let randomAns=Math.floor(Math.random()*maxNum+minNum);
 let running=true;
 let attempts=0;
 let guess;


 while(running){
    
    guess=window.prompt(`Guess number between ${maxNum}-${minNum}`);
    guess=Number(guess);

    if(isNaN(guess)){
        window.alert(" Pls enter the valid Number");
    }
    else if(guess<minNum||guess>maxNum){
        window.alert(" Pls enter the valid Number");
    }
    else{
        attempts++;

    if(guess<randomAns){
        window.alert(" Too Low!! Pls Try Again");
    }
    else if(guess>randomAns){
        window.alert(" Too High!! Pls Try Again");
    }
    else if(guess==randomAns){
        window.alert(`Hurahh!! You Guess it Correct!! Ans Was ${randomAns} And It Took Your Attempt is ${attempts} `);
        running=false;
    }
    }
    
 }