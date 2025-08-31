// console.log('Hollo World');

const quizDB = [
    {
        question: "Q1: What is the full form of HTML?",
        a: "Hello To My Land",
        b: "Hey Text Markup Language",
        c: "Hyper Text Markup Language",
        d:"Hypertext Markup Language",
        ans: "ans4"
    },
    {
        question: "Q2: What is the full form of CSS ?",
        a: "Call style Shell",
        b: "Cascading Style Sheet",
        c: "Cascading Style Sheep",
        d:"Cascading Stylo Sheet",
        ans: "ans2"
    },
    {
        question: "Q3: What is the full form of HTTP ?",
        a: "Hypertext Transfer Proto",
        b: "Hypertext Transfer Product",
        c: "Hypertext Trim Protocol",
        d:"Hypertext Transfer Protocol",
        ans: "ans4"
    },
    {
        question: "Q4: Mother of all programming ?  ?",
        a: "Javascript",
        b: "C++",
        c: "C",
        d:"Python",
        ans: "ans3"
    }
]

const question = document.querySelector('.question');
const option1 = document.querySelector('#option1');
const option2 = document.querySelector('#option2');
const option3 = document.querySelector('#option3');
const option4 = document.querySelector('#option4');
const submit = document.querySelector('#submit');

const answers = document.querySelectorAll('.answer');

const showScore = document.querySelector('#showScore');

let questionCount = 0;
let score = 0;
const loadQuestion = () =>{
    const questionList = quizDB[questionCount]
    question.innerText = questionList.question;

    option1.innerText = questionList.a;
    option2.innerText = questionList.b;
    option3.innerText = questionList.c;
    option4.innerText = questionList.d;
  }
loadQuestion();

const getCheckAnswer = () =>{
let answer;
answers.forEach((currentAnswerElement)=>{
if(currentAnswerElement.checked){
    answer = currentAnswerElement.id;
}
})
return answer;
};

const deselectAll = () =>{
  answers.forEach((currentAnswerElement)=> currentAnswerElement.checked = false )
}

submit.addEventListener('click', () =>{
    const checkedAnswer = getCheckAnswer()
    
    if(!checkedAnswer){
        alert("Please Choose any Option")
        return
    };
    
    if(checkedAnswer === quizDB[questionCount].ans){
        score ++;
    };
   
questionCount++;

deselectAll()

    if(questionCount < quizDB.length){
loadQuestion()
    }else{
showScore.innerHTML = `<h3> Your Score ${score} / ${quizDB.length} <h3/>
<button class = "btn" onclick="location.reload()">Play again </button>
`
showScore.classList.remove('scoreArea')
    }
})