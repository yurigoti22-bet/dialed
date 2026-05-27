const colorBox = document.getElementById("colorBox");
const sliders = document.getElementById("sliders");

const hue = document.getElementById("hue");
const sat = document.getElementById("sat");
const light = document.getElementById("light");

const startBtn = document.getElementById("startBtn");
const scoreText = document.getElementById("score");

let target = {};

function random(min,max){
  return Math.floor(Math.random()*(max-min+1))+min;
}

function setColor(h,s,l){
  colorBox.style.background = `hsl(${h}, ${s}%, ${l}%)`;
}

function startGame(){

  scoreText.innerHTML = "";
  sliders.style.display = "none";

  target = {
    h: random(0,360),
    s: random(20,100),
    l: random(20,80)
  };

  setColor(target.h,target.s,target.l);

  startBtn.innerHTML = "MEMORIZA...";

  setTimeout(()=>{

    sliders.style.display = "flex";

    hue.value = 180;
    sat.value = 50;
    light.value = 50;

    updatePlayerColor();

    startBtn.innerHTML = "CONFIRMAR";

    startBtn.onclick = checkScore;

  },3000);
}

function updatePlayerColor(){
  setColor(hue.value,sat.value,light.value);
}

hue.addEventListener("input",updatePlayerColor);
sat.addEventListener("input",updatePlayerColor);
light.addEventListener("input",updatePlayerColor);

function checkScore(){

  const hDiff = Math.abs(target.h - hue.value);
  const sDiff = Math.abs(target.s - sat.value);
  const lDiff = Math.abs(target.l - light.value);

  let score =
    100 -
    ((hDiff/360)*50 +
    sDiff*0.25 +
    lDiff*0.25);

  score = Math.max(0, score.toFixed(1));

  scoreText.innerHTML = `🔥 SCORE: ${score}`;

  setColor(target.h,target.s,target.l);

  startBtn.innerHTML = "JOGAR DE NOVO";
  startBtn.onclick = startGame;
}

startBtn.onclick = startGame;