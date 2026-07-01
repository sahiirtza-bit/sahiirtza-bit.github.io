let currentQuestion=0;
let score=0;
let selected=[];

function startQuiz(){
  document.getElementById("home").classList.add("hidden");
  document.getElementById("quiz").classList.remove("hidden");
  showQuestion();
}

function showQuestion(){
  const q=questions[currentQuestion];
  document.getElementById("question").innerHTML=q.question;
  document.getElementById("questionNumber").innerHTML=
    `Question ${currentQuestion+1} of ${questions.length}`;

  const answers=document.getElementById("answers");
  answers.innerHTML="";

  q.options.forEach((option,index)=>{
    const btn=document.createElement("button");
    btn.className="answer";
    btn.innerHTML=option;
    if(selected[currentQuestion]==index)
      btn.classList.add("selected");
    btn.onclick=()=>{
      selected[currentQuestion]=index;
      showQuestion();
    }
    answers.appendChild(btn);
  });

  document.getElementById("progressBar").style.width=
    ((currentQuestion+1)/questions.length)*100+"%";
}

function nextQuestion(){
  if(currentQuestion<questions.length-1){
    currentQuestion++;
    showQuestion();
  }
  else{
    finishQuiz();
  }
}

function previousQuestion(){
  if(currentQuestion>0){
    currentQuestion--;
    showQuestion();
  }
}

function finishQuiz(){
  score=0;
  questions.forEach((q,index)=>{
    if(selected[index]==q.answer)
      score++;
  });
  document.getElementById("quiz").classList.add("hidden");
  document.getElementById("result").classList.remove("hidden");
  document.getElementById("score").innerHTML=
    `${score} / ${questions.length}`;
}