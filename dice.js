




function rollDice(){
const numDice=document.getElementById("numDice").value;
const result=document.getElementById("result");
const diceImages=document.getElementById("diceImages");
const values=[];
const images=[];
for(let i=0;i<numDice;i++){
    
const value =Math.floor( Math.random()*6)+1;
values.push(value);
images.push(`<img src="dice${value}.png">`);
}

result.textContent=`Dice : ${values.join(', ')}`;
diceImages.innerHTML=images.join('');

}
    