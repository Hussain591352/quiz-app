let quesArray = [
  {
    num: 1,
    question: "What is JavaScript?",
    Option: {
      a: "database",
      b: "A programming language",
      c: "An operating system",
      d: "float"
    },
    answer: "A programming language"
  },
  {
    num: 2,
    question: "JavaScript is mainly used for?",
    Option: {
      a: "Number",
      b: "Boolean",
      c: "Making web pages interactive",
      d: "String"
    },
    answer: "Making web pages interactive"
  },
  {
    num: 3,
    question: "3. Which keyword is used to declare a variable?",
    Option: {
      a: "js",
      b: "let",
      c: "script",
      d: "code"
    },
    answer: "let"
  },
  {
    num: 4,
    question: "Which keyword cannot be reassigned?",
    Option: {
      a: "1",
      b: "var",
      c: "const",
      d: "change"
    },
    answer: "const"
  },
  {
    num: 5,
    question: "What data type is 'Hello'?",
    Option: {
      a: "function",
      b: "Object",
      c: "String",
      d: "arry"
    },
    answer: "String"
  },
  {
    num: 6,
    question: "Which value is Boolean?",
    Option: {
      a: "true",
      b: "'true'",
      c: "'false'",
      d: "Assignment karta hai"
    },
    answer: "true"
  },
  {
    num: 7,
    question: "How do you call a function?",
    Option: {
      a: "function name",
      b: "name()",
      c: "B. Prints output in console",
      d: "Saves data"
    },
    answer: "name()"
  },
  {
    num: 8,
    question: "What does return do?",
    Option: {
      a: "Stops program",
      b: "Prints output",
      c: "Sends value back",
      d: "Creates loop"
    },
    answer: "Sends value back"
  },
  {
    num: 9,
    question: "Which symbol is used for objects?",
    Option: {
      a: "--",
      b: "{}",
      c: "[]",
      d: "<>"
    },
    answer: "{}"
  },
  {
    num: 10,
    question: "Which statement checks a condition?",
    Option: {
      a: "for",
      b: "if",
      c: "loop",
      d: "switch"
    },
    answer: "if"
  }
]



let userForm = document.querySelector(".formwrapper");
let startScreen = document.querySelector(".start");
let quizBody = document.querySelector(".quizbody");
var resultBody = document.querySelector(".result");





let inpName = document.getElementById("inp_name");
let inpEmail = document.getElementById("inp_email");
let inpRoll = document.getElementById("inp_roll");
let inpInst = document.getElementById("inp_inst");


let Ques = document.getElementById("ques");
let Opt = document.getElementById("opt").children;

let btn3 = document.querySelector(".btn3");

let ttlq = document.querySelector(".ttlq");
let ttl = document.querySelector("#ttl");
let ra = document.querySelector("#ra");
let wa = document.querySelector("#wa");
let perc = document.querySelector("#perc");
let define = document.querySelector(".define");


let resName = document.getElementById("res-name");
let resEmail = document.getElementById("res-email");
let resRoll = document.getElementById("res-roll");
let resInst = document.getElementById("res-inst");

let circularProgress = document.querySelector(".circular-progress");
let progressValue = document.querySelector(".prgress-value");



let totalQus = quesArray.length;
let corrAns = 0;
let wrngAns = 0;
var counter = 0;

function startQuiz(){

    if(!inpName.value || !inpEmail.value || !inpRoll.value || !inpInst.value){
        
        Swal.fire({
  title: "Wrong Number!",
  text: "Please fill all the value!",
  icon: "error"
});
return;
  }

  userForm.style.display = "none";
  startScreen.style.display = "flex"


  document.getElementById("para-name").innerText = inpName.value
  document.getElementById("para-email").innerText = inpEmail.value
  document.getElementById("para-roll").innerText = inpRoll.value

  ttlq.innerHTML = totalQus;

}

function loadQuestion(){
  quizBody.style.display = "flex";
  startScreen.style.display = "none";


  let q = quesArray[counter];

  Ques.innerHTML = q.question;
  Opt[0].innerHTML = q.Option.a
  Opt[1].innerHTML = q.Option.b
  Opt[2].innerHTML = q.Option.c
  Opt[3].innerHTML = q.Option.d

  console.log(q);

  document.querySelector(".numb").innerHTML = counter + 1

  for(let li of Opt){
    li.classList.remove("correctAns" , "wrongAns" , "disableli");
    li.setAttribute("onclick" , "selectOpt(this)");
  }

  btn3.style.display = "none"
}

function selectOpt(ele){

  if(ele.innerHTML === quesArray[counter].answer){
    ele.className = "correctAns";
    corrAns++
  }else{
    ele.className = "wrongAns";
    wrngAns++
  
    for(let li of Opt){
    if(li.innerHTML === quesArray[counter].answer){
      li.classList.add("correctAns");
    }
  }
}

  for(let li of Opt){
    li.classList.add("disableli");
    btn3.style.display = "block";
  }

}


function nextQuestion(){

  counter++
  if(counter < quesArray.length){
    loadQuestion()
  }else{
    showResult()
  }
}


function showResult(){

  quizBody.style.display = "none";
  resultBody.style.display = "flex";

  resName.innerHTML = inpName.value
  resEmail.innerHTML = inpEmail.value
  resRoll.innerHTML = inpRoll.value
  resInst.innerHTML = inpInst.value;


  ttl.innerHTML = quesArray.length;
  ra.innerHTML = corrAns;
  wa.innerHTML = wrngAns;

  let percentage = Math.round((corrAns / totalQus) * 100);

  perc.innerHTML = percentage + "%";

  if(percentage < 60){
    define.innerHTML = "Sorry you failed! Try Again!"

    define.classList.add("fail-para")
  }else{
    define.innerHTML = "Congo, You Passed!";

    define.classList.add("pass-para");
  }


  let progressStart = 0;
  
  let progressEnd;


  if(percentage <0){
    progressEnd = 1
  }else{
    progressEnd = percentage
  }


  let speed = 100;
  let progress = setInterval(() => {
    progressStart = progressStart +1;
    progressValue.textContent = progressStart + "%"

    circularProgress.style.background = "conic-gradient(#4caf50 " + (progressStart * 3.6) + "deg, #ededed"

    if(progressStart >= progressEnd){
      clearInterval(progress)
    }



  }, speed);





}