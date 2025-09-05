let secretNumber;
let gameActive = false;

const startBtn = document.getElementById("startBtn");
const endBtn = document.getElementById("endBtn");
const checkBtn = document.getElementById("checkBtn");
const guessInput = document.getElementById("guessInput");
const message = document.getElementById("message");

startBtn.addEventListener("click", () => {
  secretNumber = Math.floor(Math.random() * 100) + 1;
  gameActive = true;
  message.textContent = "Game started! Guess a number between 1 and 100.";
  guessInput.disabled = false;
  checkBtn.disabled = false;
  guessInput.value = "";
});

endBtn.addEventListener("click", () => {
  gameActive = false;
  message.textContent = "Game ended.";
  guessInput.disabled = true;
  checkBtn.disabled = true;
});

checkBtn.addEventListener("click", () => {
  if (!gameActive) return;

  const userGuess = Number(guessInput.value);
  if (!userGuess || userGuess < 1 || userGuess > 100) {
    message.textContent = "Please enter a number between 1 and 100.";
    return;
  }

  if (userGuess === secretNumber) {
    message.textContent = `🎉 Correct! The number was ${secretNumber}.`;
    gameActive = false;
    guessInput.disabled = true;
    checkBtn.disabled = true;
  } else if (userGuess < secretNumber) {
    message.textContent = "📉 Too low. Try again.";
  } else {
    message.textContent = "📈 Too high. Try again.";
  }
});