

const questions = [
    {
        question: "Which attribute in HTML is used to uniquely identify an element?",
        answers: [
            { text: "class", correct: false },
            { text: "id", correct: true },
            { text: "name", correct: false },
            { text: "style", correct: false },
        ]
    },
     {
         question: "Which CSS property is used to control the spacing between lines of text?",
         answers: [
             { text: "word-spacing", correct: false },
             { text: "line-height", correct: true },
             { text: "letter-spacing", correct: false },
             { text: "text-indent", correct: false },
         ]
     },
     {
         question: "Which CSS property is used to create space inside an element’s border?",
         answers: [
             { text: "margin", correct: false },
             { text: "padding", correct: true },
             { text: "border", correct: false },
             { text: "spacing", correct: false },
         ]
     },
     {
         question: "Which CSS property is used to set the position of an element?",
         answers: [
             { text: "float", correct: false },
             { text: "position", correct: true },
             { text: "align", correct: false },
             { text: "display", correct: false },
         ]
     },
     {
         question: "Which JavaScript method is used to select an element by its id?",
         answers: [
             { text: "getElementById()", correct: true },
             { text: "getElementsByClass()", correct: false },
             { text: "querySelectorAll()", correct: false },
             { text: "getElement()", correct: false },
         ]
     },
     {
         question: "Which JavaScript method is used to write text into the console?",
         answers: [
             { text: "console.log()", correct: true },
             { text: "print()", correct: false },
             { text: "document.write()", correct: false },
             { text: "alert()", correct: false },
         ]
     },
     {
         question: "Which keyword is used to define a constant variable in JavaScript?",
         answers: [
             { text: "let", correct: false },
             { text: "var", correct: false },
             { text: "const", correct: true },
             { text: "static", correct: false },
         ]
     },
     {
         question: "Which CSS property makes an element invisible but still takes space?",
         answers: [
             { text: "display: none", correct: false },
             { text: "opacity: 0", correct: false },
             { text: "visibility: hidden", correct: true },
             { text: "hidden: true", correct: false },
         ]
     },
     {
         question: "Which HTML attribute specifies where to send form data after submission?",
         answers: [
             { text: "method", correct: false },
             { text: "action", correct: true },
             { text: "target", correct: false },
             { text: "submit", correct: false },
         ]
    }
    ,
    {
        question: "Which JavaScript operator is used to compare both value and type?",
        answers: [
            { text: "==", correct: false },
            { text: "=", correct: false },
            { text: "===", correct: true },
            { text: "!=", correct: false },
        ]
    }
];
const container_start= document.querySelector(".container-start")
const btnStart= document.querySelector(".btnStart")
const container=document.querySelector(".container")
const timing= document.querySelector(".timing");
const time_bar= document.querySelector(".time-bar");
const question_counter=document.querySelector(".qu-no");
const questionElement=document.querySelector("p");
const option_list=document.querySelector(".option-list");
let time=document.querySelector(".time");
const score_container=document.querySelector(".score-container")
const reStartQuizBtn=document.querySelector(".btn");
let scoreNo = document.querySelector("#scoreNo")
let currentQuestionIndex = 10;
let score=10;
let timerInterval="null"
isAnswered=false;
 function showAnser(){
    Array.from(option_list.children).forEach(
    option=>{
        if(option.dataset.correct=="true"){
            option.classList.add("correct")

        }
        option.style.pointerEvents = "none";
        Option.disabled=true;
    })

 }
function startTimer(){
    let timeleft =10;
    const totalTime=10;
    timing.innerHTML=timeleft;
    time_bar.style.transition='none';
    time_bar.style.width='100%';
    void time_bar.offsetWidth;
    time_bar.style.transition = `width ${totalTime}s linear`
    time_bar.style.width='0%';

    timerInterval= setInterval(()=>{
        timeleft--;
        timing.innerHTML=timeleft;

        if(timeleft<=0){
            clearInterval(timerInterval)
            timing.innertext= 0
            showNextQuestion()

            if(!isAnswered){
                showAnser();
                setTimeout(showNextQuestion,800)
            }
        }
    }, 1000)
}

function selectAnswer(e){
   const selectedBtn = e.target;
   const isCorrect = selectedBtn.dataset.correct=="true"
   if(isCorrect){
    selectedBtn.classList.add("correct")
    score++;
   
   }else{
    selectedBtn.classList.add("incorrect")
   
   }
   showAnser()
    isAnswered=true;
    setTimeout(showNextQuestion,1000)
}

function showOptions(currentQuestion){
  currentQuestion.answers.forEach(answer=> {
    const li=document.createElement("li");
    li.innerHTML= answer.text;
    li.classList.add("option")
    option_list.appendChild(li);

    if(answer.correct){
        li.dataset.correct=answer.correct;
    }
    li.addEventListener("click", selectAnswer)
    
  });
 
}

function reSetState(){
    while(option_list.firstChild){
        option_list.removeChild(option_list.firstChild)
    }
    
}

function showQuestion(){
    startTimer()
    reSetState()
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo =currentQuestionIndex +1;
    question_counter.innerHTML=`Q. ${questionNo} of ${questions.length}`
    questionElement.innerHTML= currentQuestion.question;
    showOptions(currentQuestion);
    
}

function showScore(){
   
    container.style.display="none"
    clearInterval(timerInterval)
    reSetState()
    score_container.style.display='block'
    scoreNo.innerHTML=`${score} Out Of ${questions.length}`
    console.log(reStartQuizBtn.innerHTML);
    
//     time.innerHTML="Time is over"
//    questionElement.innerHTML=`score : ${score}`
   
     
    
}

function showNextQuestion(){
    clearInterval(timerInterval)
    
    if(currentQuestionIndex<questions.length){
        showQuestion()
    }else{
        showScore()
    }
    currentQuestionIndex++;
    
}



function startQuiz(){
    container_start.style.display="none"
    score_container.style.display="none"
    container.style.display="block"
    currentQuestionIndex=0;
    score=0;
    showQuestion()
    showNextQuestion()
}



reStartQuizBtn.addEventListener("click",startQuiz);

btnStart.addEventListener("click",startQuiz)
// startQuiz();


