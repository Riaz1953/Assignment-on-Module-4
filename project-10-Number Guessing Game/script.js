// Generate a random number between 1 and 100
let randomNumber = Math.floor(Math.random() * 100) + 1;
let attemptsLeft = 10;

// Selecting DOM elements
const guessInput = document.getElementById("guessInput");
const guessBtn = document.getElementById("guessBtn");
const message = document.getElementById("message");
const attemptsLeftDisplay = document.getElementById("attemptsLeft");
const restartBtn = document.getElementById("restartBtn");

// Function to handle guess check
guessBtn.addEventListener("click", () => {
  const userGuess = parseInt(guessInput.value);

  // Input validation
  if (isNaN(userGuess) || userGuess < 1 || userGuess > 100) {
    message.textContent = "Please enter a valid number between 1 and 100! ⚠️";
    message.style.color = "red";
    return;
  }

  attemptsLeft--;
  attemptsLeftDisplay.textContent = attemptsLeft;

  // Game logic for matching the number
  if (userGuess === randomNumber) {
    message.textContent = `Congratulations! You guessed the correct number (${randomNumber})! 🎉`;
    message.style.color = "green";
    gameOver();
  } else if (attemptsLeft === 0) {
    message.textContent = `Game Over! The correct number was ${randomNumber}. ❌`;
    message.style.color = "red";
    gameOver();
  } else if (userGuess > randomNumber) {
    message.textContent = "Too high! Try a smaller number. 👇";
    message.style.color = "orange";
  } else if (userGuess < randomNumber) {
    message.textContent = "Too low! Try a larger number. 👆";
    message.style.color = "orange";
  }

  // Clear input field and refocus
  guessInput.value = "";
  guessInput.focus();
});

// Stop game interaction and show restart button
function gameOver() {
  guessInput.disabled = true;
  guessBtn.disabled = true;
  restartBtn.style.display = "inline-block";
}

// Reset the game state
restartBtn.addEventListener("click", () => {
  randomNumber = Math.floor(Math.random() * 100) + 1;
  attemptsLeft = 10;
  attemptsLeftDisplay.textContent = attemptsLeft;

  message.textContent = "";
  guessInput.disabled = false;
  guessBtn.disabled = false;
  guessInput.value = "";
  restartBtn.style.display = "none";
  guessInput.focus();
});
