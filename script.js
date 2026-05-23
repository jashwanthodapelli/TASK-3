const questions = [

  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Tech Modern Language",
      "Hyper Transfer Markup Language",
      "Home Tool Markup Language"
    ],
    answer: "Hyper Text Markup Language"
  },

  {
    question: "Which language is used for styling web pages?",
    options: [
      "HTML",
      "CSS",
      "Python",
      "C++"
    ],
    answer: "CSS"
  },

  {
    question: "Which language makes websites interactive?",
    options: [
      "Java",
      "C",
      "JavaScript",
      "PHP"
    ],
    answer: "JavaScript"
  }

];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");

const optionBtns =
  document.querySelectorAll(".option-btn");

const nextBtn =
  document.getElementById("next-btn");

const scoreBox =
  document.getElementById("score-box");

const scoreEl =
  document.getElementById("score");

const questionNumber =
  document.getElementById("question-number");

const scoreLive =
  document.getElementById("score-live");


// ======================
// Load Question
// ======================

function loadQuestion(){

  resetButtons();

  let q = questions[currentQuestion];

  questionNumber.textContent =
    `Question ${currentQuestion + 1} of ${questions.length}`;

  questionEl.textContent = q.question;

  optionBtns.forEach((btn,index)=>{

    btn.textContent = q.options[index];

    btn.onclick = ()=>checkAnswer(btn,q.answer);

  });

  // Last question button text
  if(currentQuestion === questions.length - 1){

    nextBtn.textContent = "Submit Quiz ✅";

  }else{

    nextBtn.textContent = "Next Question →";
  }
}


// ======================
// Check Answer
// ======================

function checkAnswer(selectedBtn,correctAnswer){

  optionBtns.forEach(btn=>{

    btn.disabled = true;

  });

  // Correct Answer
  if(selectedBtn.textContent === correctAnswer){

    selectedBtn.classList.add("correct");

    selectedBtn.innerHTML += " ✅";

    score++;

    scoreLive.textContent =
      `Score: ${score}`;

  }

  // Wrong Answer
  else{

    selectedBtn.classList.add("wrong");

    selectedBtn.innerHTML += " ❌";

    optionBtns.forEach(btn=>{

      if(btn.textContent === correctAnswer){

        btn.classList.add("correct");

        btn.innerHTML += " ✅";
      }

    });
  }

  nextBtn.style.display = "block";
}


// ======================
// Next Button
// ======================

nextBtn.addEventListener("click",()=>{

  currentQuestion++;

  if(currentQuestion < questions.length){

    loadQuestion();

  }else{

    showScore();
  }

});


// ======================
// Reset Buttons
// ======================

function resetButtons(){

  nextBtn.style.display = "none";

  optionBtns.forEach(btn=>{

    btn.disabled = false;

    btn.classList.remove("correct");
    btn.classList.remove("wrong");

  });

}


// ======================
// Show Final Score
// ======================

function showScore(){

  document.querySelector(".quiz-box").style.display =
    "none";

  scoreBox.style.display = "block";

  scoreEl.textContent =
    `${score} / ${questions.length}`;
}


// Initial Load
loadQuestion();


// ======================
// Joke Generator API
// ======================

const jokeBtn =
  document.getElementById("joke-btn");

const jokeEl =
  document.getElementById("joke");

jokeBtn.addEventListener("click",async()=>{

  jokeEl.textContent =
    "Loading joke... 😂";

  try{

    const response = await fetch(
      "https://official-joke-api.appspot.com/random_joke"
    );

    const data = await response.json();

    jokeEl.innerHTML =
      `<strong>${data.setup}</strong><br><br>${data.punchline}`;

  }

  catch(error){

    jokeEl.textContent =
      "Failed to load joke.";

  }

});