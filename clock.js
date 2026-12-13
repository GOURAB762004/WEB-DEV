
function clockUpdate(){
    const now=new Date();
    

    let hours=now.getHours();

    const Meridian= hours >=12 ? "PM" : "AM";
    hours=hours % 12 || 12;
    hours=hours.toString().padStart(2, 0);
    const minutes=now.getMinutes().toString().padStart(2, 0);

    const seconds=now.getSeconds().toString().padStart(2, 0);

    const time= `${hours}:${minutes}:${seconds} ${Meridian}`;
 
    document.getElementById("clock").textContent=time;
    
}

clockUpdate();
setInterval(clockUpdate, 1000);
