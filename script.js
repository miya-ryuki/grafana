function doorOpen(){
    alert("ドアを開門しました");
}

function doorLock(){
    alert("ドアを施錠しました");
}

function lightOn(){
    alert("照明をONにしました");
}

function lightOff(){
    alert("照明をOFFにしました");
}

function alarmStop(){
    alert("警報を停止しました");
}

function updateClock(){

    const now = new Date();

    const dateTime =
        now.getFullYear() + "/" +
        String(now.getMonth()+1).padStart(2,"0") + "/" +
        String(now.getDate()).padStart(2,"0") + " " +
        String(now.getHours()).padStart(2,"0") + ":" +
        String(now.getMinutes()).padStart(2,"0") + ":" +
        String(now.getSeconds()).padStart(2,"0");

    document.getElementById("clock").textContent = dateTime;
}

updateClock();
setInterval(updateClock,1000);
