function doorOpen() {
    alert("ドアを開門しました");
}

function doorLock() {
    alert("ドアを施錠しました");
}

function lightOn() {
    alert("照明 ON");
}

function lightOff() {
    alert("照明 OFF");
}

function alarmStop() {
    alert("警報停止");
}

function updateClock() {

    const now = new Date();

    const str =
        now.getFullYear() + "/" +
        String(now.getMonth() + 1).padStart(2, "0") + "/" +
        String(now.getDate()).padStart(2, "0") + " " +
        String(now.getHours()).padStart(2, "0") + ":" +
        String(now.getMinutes()).padStart(2, "0") + ":" +
        String(now.getSeconds()).padStart(2, "0");

    document.getElementById("clock").textContent = str;
}

updateClock();
setInterval(updateClock, 1000);
