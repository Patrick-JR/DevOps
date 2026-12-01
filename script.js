const choices = Array.from(document.querySelectorAll('.color-choice'));
const message = document.getElementById('message');
const attemptsDisplay = document.getElementById('attempts');
const newGameButton = document.getElementById('newGameButton');
const maxAttempts = 3;
let attemptsLeft;
let winningColor;

function startNewGame() {
  winningColor = choices[Math.floor(Math.random() * choices.length)].dataset.color;
  message.textContent = '';
  message.className = '';
  attemptsLeft = maxAttempts;
  attemptsDisplay.textContent = `Guesses left: ${attemptsLeft}`;
  document.body.style.backgroundColor = '#f1f3f5';
  newGameButton.hidden = true;
  choices.forEach((choice) => {
    choice.disabled = false;
  });
}

choices.forEach((choice) => {
  choice.addEventListener('click', () => {
    document.body.style.backgroundColor = choice.style.backgroundColor;
    attemptsLeft -= 1;
    attemptsDisplay.textContent = `Guesses left: ${attemptsLeft}`;

    if (choice.dataset.color === winningColor) {
      message.textContent = `You won! The color was ${winningColor}!`;
      message.className = 'winner';
      choices.forEach((colorChoice) => {
        colorChoice.disabled = true;
      });
      newGameButton.hidden = false;
    } else if (attemptsLeft === 0) {
      message.textContent = `Game over! The color was ${winningColor}.`;
      message.className = 'loser';
      choices.forEach((colorChoice) => {
        colorChoice.disabled = true;
      });
      newGameButton.hidden = false;
    } else {
      message.textContent = `Not this one, try again. ${attemptsLeft} guesses left!`;
    }
  });
});

newGameButton.addEventListener('click', startNewGame);

startNewGame();