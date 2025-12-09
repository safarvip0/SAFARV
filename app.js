
const QUESTIONS_PER_LEVEL = 15;
let questionsList = [];
fetch('questions.json')
  .then(res => res.json())
  .then(data => {
    questionsList = data;
    loadQ();
  });

let current = 0;
let score = 0;
let level = 1;

const correctSound = document.getElementById("correctSound");
const wrongSound = document.getElementById("wrongSound");
const langSelect   = document.getElementById("language");

function loadQ() {
  if(current >= questionsList.length) {
    const lang = langSelect.value;
    alert(lang==="ar"?"🎉 انتهت كل الأسئلة!":"🎉 All questions completed!");
    return;
  }
  const lang = langSelect.value;
  const q = questionsList[current];
  document.getElementById("trivia").innerText = "";

  const questionText = lang==="ar"? q.q_ar : q.q_en;
  document.getElementById("question").innerText = questionText;

  const opts = lang==="ar"? q.options_ar : q.options_en;
  const optsDiv = document.getElementById("options");
  optsDiv.innerHTML = "";
  opts.forEach((opt, idx)=>{
    const btn = document.createElement("button");
    btn.innerText = opt;
    btn.className="option-btn";
    btn.onclick = ()=>check(idx);
    optsDiv.appendChild(btn);
  });
}

function check(selected){
  const lang = langSelect.value;
  const q = questionsList[current];
  const isCorrect = selected === q.correct;

  if(isCorrect){ score+=10; correctSound.currentTime=0; correctSound.play();}
  else {wrongSound.currentTime=0; wrongSound.play();}

  document.getElementById("score").innerText = lang==="ar"? `النقاط: ${score}` : `Score: ${score}`;
  document.getElementById("trivia").innerText = lang==="ar"? q.trivia_ar : q.trivia_en;

  current++;
  if(current%QUESTIONS_PER_LEVEL===0) level++;
  document.getElementById("level").innerText = lang==="ar"? `المستوى: ${level}` : `Level: ${level}`;

  setTimeout(loadQ,1200);
}

langSelect.onchange = loadQ;
