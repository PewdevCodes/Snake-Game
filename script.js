let foodsEaten = 0;
let speed = 300; // starting speed

const board = document.querySelector('.board');
const startButton = document.querySelector('.btn-start');
const modal = document.querySelector('.modal');
const startGameModal = document.querySelector('.start-game');
const gameOverModal = document.querySelector('.game-over');
const restartButton = document.querySelector('.btn-restart');
const startGameButton = document.querySelector('.btn-start');

const highScoreElement = document.querySelector('#high-score');
const scoreElement = document.querySelector('#score');
const timeElement = document.querySelector('#time');

// Background music
const bgMusic = new Audio("sounds/mid.mp3");
bgMusic.loop = true;
bgMusic.volume = 0.10; 

const blockHeight = 50;
const blockWidth = 50;

let highScore = localStorage.getItem('highScore')
  ? parseInt(localStorage.getItem('highScore'))
  : 0;
let score = 0;
let startTime = null;
let timerInterval = null;
let elapsedSeconds = 0;

const cols = Math.floor(board.clientWidth / blockWidth);
const rows = Math.floor(board.clientHeight / blockHeight);

// Initialize display
highScoreElement.innerText = highScore;
scoreElement.innerText = score;
timeElement.innerText = '00:00';

let intervalId = null;
let food = {
  x: Math.floor(Math.random() * rows),
  y: Math.floor(Math.random() * cols),
};

const blocks = [];
let snake = [
  {
    x: 1,
    y: 3,
  },
  {
    x: 1,
    y: 4,
  },
  {
    x: 1,
    y: 5,
  },
];

let direction = 'left';

// for (let i = 0; i < rows * cols; i++) {
//     const block = document.createElement('div');
//     block.classList.add('block');
//     board.appendChild(block);
// }

for (let row = 0; row < rows; row++) {
  for (let col = 0; col < cols; col++) {
    const block = document.createElement('div');
    block.classList.add('block');
    board.appendChild(block);
    // block.innerText = `${row}, ${col}`;
    blocks[`${row},${col}`] = block;
  }
}

function spawnGhost(x, y) {
  const ghost = document.createElement("div");
  ghost.className = "ghost";

  ghost.style.left = `${y * blockWidth}px`;
  ghost.style.top = `${x * blockHeight}px`;

  board.appendChild(ghost);

  // Fade out after 50ms
  setTimeout(() => {
    ghost.style.opacity = "0";
  }, 50);

  // Remove from DOM
  setTimeout(() => ghost.remove(), 400);
}

// blocks[`${segment.x},${segment.y}`].style.transform = 
// `translate(${segment.y * 50}px, ${segment.x * 50}px)`;


function render() {
  let head = null;

  // Clear old food & draw new food
  blocks[`${food.x},${food.y}`].classList.add('food');

  // Calculate new head position
  if (direction === 'left') {
    head = { x: snake[0].x, y: snake[0].y - 1 };
  } else if (direction === 'right') {
    head = { x: snake[0].x, y: snake[0].y + 1 };
  } else if (direction === 'up') {
    head = { x: snake[0].x - 1, y: snake[0].y };
  } else if (direction === 'down') {
    head = { x: snake[0].x + 1, y: snake[0].y };
  }

  // Border hit = game over
  if (head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols) {
    clearInterval(intervalId);
    clearInterval(timerInterval);


    bgMusic.pause();

    modal.style.display = 'flex';
    startGameModal.style.display = 'none';
    gameOverModal.style.display = 'flex';
    return;
  }

  // ---- FOOD EAT & PARTICLE EXPLOSION ----
  if (head.x === food.x && head.y === food.y) {
    createParticleExplosion(food.x, food.y);

    foodsEaten++;

    if (foodsEaten % 7 === 0) {
      speed = Math.max(80, speed - 20); 
      clearInterval(intervalId);
      intervalId = setInterval(() => render(), speed);
    }


    blocks[`${food.x},${food.y}`].classList.remove('food');
    food = {
      x: Math.floor(Math.random() * rows),
      y: Math.floor(Math.random() * cols),
    };

    snake.unshift(head);

    score += 10;
    scoreElement.innerText = score;

    if (score > highScore) {
      highScore = score;
      highScoreElement.innerText = highScore;
      localStorage.setItem('highScore', highScore);
    }
  }

  // Clear old snake rendering
  snake.forEach((segment) => {
    blocks[`${segment.x},${segment.y}`].classList.remove('fill');
    blocks[`${segment.x},${segment.y}`].classList.remove('head');
  });

  // Move snake
  snake.unshift(head);
  snake.pop();

  // Render new snake
// Render new snake


snake.forEach((segment, index) => {
  if (index === 0) {
    // spawn ghost for the head
    spawnGhost(segment.x, segment.y);

    blocks[`${segment.x},${segment.y}`].classList.add('head');
  } else {
    blocks[`${segment.x},${segment.y}`].classList.add('fill');
  }
});

}


// function render() {
//   let head = null;

//   blocks[`${food.x},${food.y}`].classList.add('food');

//   if (direction === 'left') {
//     head = {
//       x: snake[0].x,
//       y: snake[0].y - 1,
//     };
//   } else if (direction === 'right') {
//     head = {
//       x: snake[0].x,
//       y: snake[0].y + 1,
//     };
//   } else if (direction === 'up') {
//     head = {
//       x: snake[0].x - 1,
//       y: snake[0].y,
//     };
//   } else if (direction === 'down') {
//     head = {
//       x: snake[0].x + 1,
//       y: snake[0].y,
//     };
//   }

//   if (head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols) {
//     // window.location.reload();
//     clearInterval(intervalId);
//     clearInterval(timerInterval);

//     modal.style.display = 'flex';
//     startGameModal.style.display = 'none';
//     gameOverModal.style.display = 'flex';
//     return;
//   }

//   // food consume logic

//   if (head.x === food.x && head.y === food.y) {
//     blocks[`${food.x},${food.y}`].classList.remove('food');
//     food = {
//       x: Math.floor(Math.random() * rows),
//       y: Math.floor(Math.random() * cols),
//     };

//     snake.unshift(head);

//     score = score + 10;
//     scoreElement.innerText = score;

//     if (score > highScore) {
//       highScore = score;
//       highScoreElement.innerText = highScore;
//       localStorage.setItem('highScore', highScore);
//     }
//   }
//   snake.forEach((segment) => {
//     blocks[`${segment.x},${segment.y}`].classList.remove('fill');
//     blocks[`${segment.x},${segment.y}`].classList.remove('head');
//   });

//   snake.unshift(head);
//   snake.pop();

//   snake.forEach((segment, index) => {
//     if (index === 0) {
//       blocks[`${segment.x},${segment.y}`].classList.add('head');
//     } else {
//       blocks[`${segment.x},${segment.y}`].classList.add('fill');
//     }
//   });
// }

// intervalId = setInterval( () => {

//     render();
// } , 300);

function updateTimer() {
  elapsedSeconds++;
  const minutes = Math.floor(elapsedSeconds / 60);
  const seconds = elapsedSeconds % 60;
  timeElement.innerText = `${String(minutes).padStart(2, '0')}:${String(
    seconds
  ).padStart(2, '0')}`;
}

/* ----------------------------- */
/* THEME SYSTEM - JS LOGIC       */
/* ----------------------------- */

const themes = [
  "theme-neon",
  "theme-forest",
  "theme-glass",
  "theme-gameboy"
];

let currentTheme = 0;

const themeBtn = document.querySelector(".theme-toggle");

// Load saved theme
const savedThemeIndex = localStorage.getItem("snakeThemeIndex");
if (savedThemeIndex !== null) {
  currentTheme = parseInt(savedThemeIndex);
  document.body.classList.add(themes[currentTheme]);
}

// Toggle themes
themeBtn.addEventListener("click", () => {
  document.body.classList.remove(themes[currentTheme]);
  currentTheme = (currentTheme + 1) % themes.length;
  document.body.classList.add(themes[currentTheme]);
  localStorage.setItem("snakeThemeIndex", currentTheme);
});


startButton.addEventListener('click', () => {
  modal.style.display = 'none';
  elapsedSeconds = 0;
  score = 0;
  scoreElement.innerText = score;
  timeElement.innerText = '00:00';

  bgMusic.currentTime = 0;
  bgMusic.play();

  timerInterval = setInterval(updateTimer, 1000);
  intervalId = setInterval(() => {
    render();
  }, 300);
});

restartButton.addEventListener('click', restartGame);

function restartGame() {
  blocks[`${food.x},${food.y}`].classList.remove('food');
  snake.forEach((segment) => {
    blocks[`${segment.x},${segment.y}`].classList.remove('fill');
    blocks[`${segment.x},${segment.y}`].classList.remove('head');
  });
  modal.style.display = 'none';

  bgMusic.currentTime = 0;
  bgMusic.play();

  direction = 'down';
  snake.length = 0;
  snake = [
    {
      x: 1,
      y: 3,
    },
  ];
  food = {
    x: Math.floor(Math.random() * rows),
    y: Math.floor(Math.random() * cols),
  };

  elapsedSeconds = 0;
  score = 0;
  scoreElement.innerText = score;
  timeElement.innerText = '00:00';

  timerInterval = setInterval(updateTimer, 1000);
  intervalId = setInterval(() => {
    render();
  }, 300);
}

addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft') {
    direction = 'left';
  } else if (event.key === 'ArrowRight') {
    direction = 'right';
  } else if (event.key === 'ArrowUp') {
    direction = 'up';
  } else if (event.key === 'ArrowDown') {
    direction = 'down';
  }
});


function createParticleExplosion(x, y) {
  const centerX = y * blockWidth + blockWidth / 2;
  const centerY = x * blockHeight + blockHeight / 2;

  /* Flash */
  const flash = document.createElement("div");
  flash.classList.add("flash");
  flash.style.left = `${centerX - 20}px`;
  flash.style.top = `${centerY - 20}px`;
  board.appendChild(flash);
  setTimeout(() => flash.remove(), 300);

  /* Shockwave */
  const shock = document.createElement("div");
  shock.classList.add("shockwave");
  shock.style.left = `${centerX - 5}px`;
  shock.style.top = `${centerY - 5}px`;
  board.appendChild(shock);
  setTimeout(() => shock.remove(), 500);

  /* Particles */
  for (let i = 0; i < 18; i++) {
    const p = document.createElement("div");
    p.classList.add("explosion-particle");

    // random neon color
    const colors = ["#00eaff", "#00d4ff", "#ff2b63", "#ffe96b"];
    p.style.background = colors[Math.floor(Math.random() * colors.length)];

    p.style.left = `${centerX}px`;
    p.style.top = `${centerY}px`;

    board.appendChild(p);

    const angle = Math.random() * 2 * Math.PI;
    const distance = 40 + Math.random() * 50;

    const dx = Math.cos(angle) * distance;
    const dy = Math.sin(angle) * distance;

    // animated burst
    requestAnimationFrame(() => {
      p.style.transform = `translate(${dx}px, ${dy}px) scale(0.2)`;
      p.style.opacity = "0";
    });

    setTimeout(() => p.remove(), 400);
  }
}


window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  setTimeout(() => {
    loader.classList.add("hidden");
  }, 800); // small delay for smooth feel
});




