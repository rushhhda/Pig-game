let playerOne = document.querySelector("#player1");
let playerTwo = document.querySelector("#player2");
let score1 = document.querySelector("#score1");
let score2 = document.querySelector("#score2");
let current1 = document.querySelector("#current1");
let current2 = document.querySelector("#current2");
let dice = document.querySelector("#dice");
let newGame = document.querySelector("#new");

let hold = document.querySelector("#hold");
let result = document.querySelector("#result");

player1 = true;
let scoreOne = 0;
let scoreTwo = 0;
let currentOne = 0;
let currentTwo = 0;

dice.addEventListener("click", () => {
  num = Math.floor(Math.random() * 6) + 1;
  if (num === 1) {
    dice.style.backgroundImage = "url('images/Dice1.png')";
  }
  if (num === 2) {
    dice.style.backgroundImage = "url('images/Dice2.png')";
  }
  if (num === 3) {
    dice.style.backgroundImage = "url('images/Dice3.png')";
  }
  if (num === 4) {
    dice.style.backgroundImage = "url('images/Dice4.png')";
  }
  if (num === 5) {
    dice.style.backgroundImage = "url('images/Dice5.png')";
  }
  if (num === 6) {
    dice.style.backgroundImage = "url('images/Dice6.png')";
  }
  play(num);
});

const play = (num) => {
  if (player1) {
    playerOne.backgroundColor = "rgba(216, 112, 147,0.5)";
    if (num === 1) {
      scoreOne = 0;
      player1 = false;
      player2 = true;
    } else {
      scoreOne += num;
    }

    score1.innerText = scoreOne;
  } else if (player2) {
    playerTwo.backgroundColor = "rgba(216, 112, 147,0.5)";
    if (num === 1) {
      scoreTwo = 0;
      player2 = false;
      player1 = true;
    } else {
      scoreTwo += num;
    }
    score2.innerText = scoreTwo;
  }
  console.log(player1, player2);
};

hold.addEventListener("click", () => {
  if (player1) {
    currentOne += scoreOne;
    current1.innerText = currentOne;
    scoreOne = 0;
    score1.innerText = scoreOne;
    player1 = false;
    player2 = true;
  } else if (player2) {
    currentTwo += scoreTwo;
    current2.innerText = currentTwo;
    scoreTwo = 0;
    score2.innerText = scoreTwo;
    player2 = false;
    player1 = true;
  }
});

newGame.addEventListener("click", () => {
  scoreOne = 0;
  currentOne = 0;
  scoreTwo = 0;
  currentTwo = 0;
  score1.innerText = scoreOne;
  score2.innerText = scoreTwo;
  current1.innerText = currentOne;
  current2.innerText = currentTwo;
  player1 = true;
  player2 = false;
  dice.style.backgroundImage = "url('images/Dice1.png')";
});
