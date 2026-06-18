let randomNumber = Math.floor(Math.random() * 10) + 1;

let attempts = 0;

let guessInput = document.getElementById("guessInput");
let checkBtn = document.getElementById("checkBtn");
let restartBtn = document.getElementById("restartBtn");
let message = document.getElementById("message");
let attemptText = document.getElementById("attempts");

checkBtn.addEventListener("click", checkGuess);

restartBtn.addEventListener("click", restartGame);

function checkGuess() {
  let guess = Number(guessInput.value);

  attempts++;
  attemptText.textContent = attempts;
  if (guess === randomNumber) {
    message.textContent = "🎉 Congratulations! You Won!";
    message.style.color = "green";
  } else if (guess < randomNumber) {
    message.textContent = "📉 Too Low! Try Again.";
    message.style.color = "orange";
  } else {
    message.textContent = "📈 Too High! Try Again.";
    message.style.color = "red";
  }
}

function restartGame() {
  randomNumber = Math.floor(Math.random() * 10) + 1;

  attempts = 0;
  attemptText.textContent = attempts;

  guessInput.value = "";

  message.textContent = "";
}
