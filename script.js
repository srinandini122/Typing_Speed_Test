let startTime;

function startTest(){
startTime = new Date().getTime();

setTimeout(()=>{
let endTime = new Date().getTime();
let totalTime = (endTime - startTime)/1000;

let typedText = document.getElementById("input").value;
let words = typedText.split(" ").length;

let speed = Math.round((words/totalTime)*60);

document.getElementById("result").innerText =
"Your typing speed is " + speed + " WPM";
},10000);
}