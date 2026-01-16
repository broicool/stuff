function random(){
    document.getElementById("circle").style.top = Math.random() * 98 + 1 + "%";
    document.getElementById("circle").style.left = Math.random() * 98 + 1 + "%";
}
random();
var circle = document.getElementById("circle");
function saveSettings(){
    var size = document.getElementById("size");
    var speed = document.getElementById("speed");
    circle.style.width = size.value + "px";
    circle.style.height = size.value + "px";
    circle.style.transition = speed.value + "s";
    settings(false);
}
function settings(state){
    var gray = document.getElementById("grayedOut");
    var box = document.getElementById("settings");
    if(state == true){
        gray.style.width = "100%";
        gray.style.height = "100%";
        box.style.width =  "50%";
        box.style.height = "50%";
        box.innerHTML = '<h1>Settings</h1><div class="settingsBox"><h2>Size</h2><select id="size"><option value="10">10px</option><option value="25">25px</option><option value="45">45px</option></select></div>   <div class="settingsBox"><h2>Speed</h2><select id="speed"><option value="0.5">0.5s</option><option value="1">1s</option><option value="2">2s</option></select></div><br><br><br> <button onclick="settings(false);">Close</button> <button onclick="saveSettings();">Save</button>'
    }
    if(state == false) {
        gray.style.width = "0%";
        gray.style.height = "0%";
        box.style.width =  "0%";
        box.style.height = "0%";
        box.innerHTML = "";
    }
}