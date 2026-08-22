let score = 0;
let timeLeft = 30;

const btn = document.querySelector("#clickBtn");
const scoreDisplay = document.querySelector("#score");
const timerDisplay = document.querySelector("#timer");

const handleStartGame = () => {
  if (timeLeft > 0) {
    score++;
    scoreDisplay.textContent = score;
  }
};

btn.addEventListener("click", handleStartGame);

const gameTimer = setInterval(() => {
  timeLeft--;
  timerDisplay.textContent = timeLeft;

  if (timeLeft <= 0) {
    clearInterval(gameTimer);
    alert(`Гра закінчена! Ваш результат: ${score} балів.`);
  }
}, 1000);
