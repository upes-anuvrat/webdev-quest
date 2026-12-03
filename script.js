const demoButton = document.querySelector("#demo-button");
const demoMessage = document.querySelector("#demo-message");
demoButton.addEventListener("click", () => {
  demoMessage.textContent = "The DOM has changed!";
});

const nameForm = document.querySelector("#name-form");
const nameInput = document.querySelector("#learner-name");
const formFeedback = document.querySelector("#form-feedback");
nameForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const value = nameInput.value.trim();
  if (value.length < 2) {
    formFeedback.textContent = "Please enter at least two characters.";
    nameInput.focus();
    return;
  }
  formFeedback.textContent = "Thanks, " + value + "! Your input is valid.";
});

const questions = [
  {topic:"WEB FUNDAMENTALS",question:"Which pair describes the basic request-and-response participants when a webpage is accessed?",options:["Browser and web server","CSS and JavaScript","Domain and bookmark","Table and form"],answer:0,explanation:"The browser requests a resource and the web server responds."},
  {topic:"HTTP / HTTPS",question:"What are HTTP and HTTPS?",options:["CSS selectors","Web communication protocols","HTML elements","JavaScript data types"],answer:1,explanation:"They are protocols used for communication between browsers and web servers."},
  {topic:"HTML5",question:"Which semantic element represents the dominant content of a page?",options:["<main>","<paint>","<stylebox>","<scriptbox>"],answer:0,explanation:"The main element represents the dominant content of the body."},
  {topic:"HTML LINKS",question:"Which attribute specifies the destination of a hyperlink?",options:["src","alt","href","class"],answer:2,explanation:"The href attribute gives the link destination."},
  {topic:"CSS SELECTORS",question:"Which selector targets an element with id='header'?",options:[".header","#header","*header","header()"],answer:1,explanation:"The hash symbol selects an element by ID."},
  {topic:"CSS BOX MODEL",question:"Which four areas make up the CSS box model?",options:["Text, font, color, image","Content, padding, border, margin","Header, body, footer, nav","Width, height, flex, grid"],answer:1,explanation:"The box model consists of content, padding, border, and margin."},
  {topic:"JAVASCRIPT",question:"Which method registers an event handler on an element?",options:["addEventListener()","writeStyle()","makeEvent()","setHTMLFile()"],answer:0,explanation:"addEventListener registers a function for a chosen event."},
  {topic:"RESPONSIVE CSS",question:"What is the purpose of a CSS media query?",options:["Run a JavaScript loop","Apply CSS based on device or viewport conditions","Create a table","Validate a form"],answer:1,explanation:"Media queries apply styles when conditions such as viewport width are met."}
];

let questionIndex = 0;
let score = 0;
let selected = false;
const topic = document.querySelector("#quiz-topic");
const progress = document.querySelector("#quiz-progress");
const progressFill = document.querySelector("#progress-fill");
const questionText = document.querySelector("#question-text");
const answerOptions = document.querySelector("#answer-options");
const feedback = document.querySelector("#quiz-feedback");
const nextButton = document.querySelector("#next-question");
const restartButton = document.querySelector("#restart-quiz");

function renderQuestion() {
  const item = questions[questionIndex];
  selected = false;
  topic.textContent = item.topic;
  progress.textContent = "QUESTION " + (questionIndex + 1) + " / " + questions.length;
  progressFill.style.width = ((questionIndex + 1) / questions.length * 100) + "%";
  questionText.textContent = item.question;
  feedback.textContent = "";
  answerOptions.replaceChildren();
  nextButton.disabled = true;
  nextButton.textContent = questionIndex === questions.length - 1 ? "See results" : "Next question";

  item.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "option";
    button.textContent = String.fromCharCode(65 + index) + ". " + option;
    button.addEventListener("click", () => chooseAnswer(index));
    answerOptions.append(button);
  });
}

function chooseAnswer(index) {
  if (selected) return;
  selected = true;
  const item = questions[questionIndex];
  const buttons = answerOptions.querySelectorAll("button");
  buttons.forEach((button, optionIndex) => {
    button.disabled = true;
    if (optionIndex === item.answer) button.classList.add("correct");
    if (optionIndex === index && index !== item.answer) button.classList.add("incorrect");
  });
  if (index === item.answer) {
    score += 1;
    feedback.textContent = "Correct. " + item.explanation;
  } else {
    feedback.textContent = "Not quite. " + item.explanation;
  }
  nextButton.disabled = false;
}

function showResult() {
  topic.textContent = "PRACTICE COMPLETE";
  progress.textContent = questions.length + " QUESTIONS ANSWERED";
  progressFill.style.width = "100%";
  questionText.textContent = "You scored " + score + " out of " + questions.length + " (" + Math.round(score / questions.length * 100) + "%).";
  answerOptions.replaceChildren();
  feedback.textContent = score / questions.length >= .75 ? "Good work. Keep revising the module topics." : "Review the explanations and try again.";
  nextButton.disabled = true;
  nextButton.textContent = "Completed";
}

nextButton.addEventListener("click", () => {
  if (!selected) return;
  if (questionIndex < questions.length - 1) {
    questionIndex += 1;
    renderQuestion();
  } else {
    showResult();
  }
});

restartButton.addEventListener("click", () => {
  questionIndex = 0;
  score = 0;
  renderQuestion();
});

renderQuestion();
