
let playerScore = 0;
let computerScore = 0;
let isMuted = false;

const sounds = {
  snake: new Audio('assets/snake.mp3'),
  water: new Audio('assets/water.mp3'),
  gun: new Audio('assets/gun.mp3'),
  click: new Audio('assets/click.wav')
};

function makeChoice(playerChoice) {
  if (!isMuted) sounds.click.play();
  const choices = ['snake', 'water', 'gun'];
  const computerChoice = choices[Math.floor(Math.random() * 3)];
  let result = '';

  if (playerChoice === computerChoice) {
    result = `Both chose ${playerChoice}. It's a draw!`;
  } else if (
    (playerChoice === 'snake' && computerChoice === 'water') ||
    (playerChoice === 'water' && computerChoice === 'gun') ||
    (playerChoice === 'gun' && computerChoice === 'snake')
  ) {
    result = `You chose ${playerChoice} and computer chose ${computerChoice}. You win!`;
    playerScore++;
    if (!isMuted) sounds[playerChoice].play();
  } else {
    result = `You chose ${playerChoice} and computer chose ${computerChoice}. You lose!`;
    computerScore++;
    if (!isMuted) sounds[computerChoice].play();
  }

  document.getElementById('player-score').innerText = playerScore;
  document.getElementById('computer-score').innerText = computerScore;
  document.getElementById('result').innerText = result;
}

function resetGame() {
  playerScore = 0;
  computerScore = 0;
  document.getElementById('player-score').innerText = '0';
  document.getElementById('computer-score').innerText = '0';
  document.getElementById('result').innerText = 'Choose your move!';
}

function toggleMute() {
  isMuted = !isMuted;
  document.getElementById('bg-music').muted = isMuted;
}
