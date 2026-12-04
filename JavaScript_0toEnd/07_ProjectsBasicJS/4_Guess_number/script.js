let randomNumber = parseInt(Math.random() * 100 + 1);
const form = document.querySelector("form")
const userInput = document.querySelector("#userInput")

const guesses = document.querySelector(".guessess")
const remainGuess = document.querySelector(".remainGuess")

const lowOrHigh = document.querySelector(".lowOrHigh")

const p = document.createElement("p")

let prevGuess = []
let numGuess = 1;

let playGame = true;

if (playGame) {
  form.addEventListener("submit", (evt) => {
    evt.preventDefault();
    const guess = parseInt(userInput.value)
    validateGuess(guess)
  })
}


// logic

function validateGuess(guess) {
  if (isNaN(guess)) {
    alert('Please enter a valid number')
  } else if (guess < 1) {
    alert('Please enter a more than 0')
  } else if (guess > 100) {
    alert('Please enter a number less than 100')
  } else {
    prevGuess.push(guess);
    if (numGuess === 11) {
      displayGuess(guess)
      displayMessage(`Game Over.Random number was ${randomNumber}`)
      endGame()
    } else {
      displayGuess(guess)
      checkGuess(guess)
    }
  }
}

function checkGuess(guess) {
  if (guess === randomNumber) {
    displayMessage(`You guessed it right.`)
    endGame()
  } else if (guess < randomNumber) {
    displayMessage(`You guessed lower .`)
  } else if (guess > randomNumber) {
    displayMessage(`You guessed more.`)
  }
}


function displayGuess(guess) {
  userInput.value = ''
  guesses.innerHTML += `${guess}    `
  numGuess++
  remainGuess.innerHTML = `${11-numGuess}`
}

function displayMessage(message) {
  lowOrHigh.innerHTML=`<h2>${message}</h2>`
}

function endGame() {
  userInput.value = ''
  userInput.setAttribute('disabled', '')
  p.classList.add('button')
  p.innerHTML = `<h2 id="newGame">Start new Game</h2>`
  document.querySelector("#main").appendChild(p)
  playGame = false;
  newGame()
}

function newGame() {
  const newGameBtn = document.querySelector("#newGame")
  newGameBtn.addEventListener("click", (evt) => {
    randomNumber = parseInt(Math.random() * 100 + 1);
    prevGuess = []
    numGuess = 1
    displayMessage(``)
    guesses.innerHTML = ''
    remainGuess.innerHTML = `${11 - numGuess}`
    userInput.removeAttribute('disabled')
    document.querySelector("#main").removeChild(p)
    
    playGame = true;
  })
}
