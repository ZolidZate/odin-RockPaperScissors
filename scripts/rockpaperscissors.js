let gameRound = 1;
const choices = ["Rock", "Paper", "Scissors"];

let humanScore = 0;
let computerScore = 0;

// while (gameRound <= 5) {
//     playGame();
//     gameRound++;
// } 

function playGame(humanChoice) {
    // let humanChoice = getHumanChoice();
    let computerChoice = getComputerChoice(choices);

    playRound(humanChoice, computerChoice);

    function playRound(humanChoice, computerChoice) {

        resultsDiv.textContent = ""; // Clear previous results
        paragraphHumanResult.textContent = "Human choice: " + humanChoice;
        resultsDiv.appendChild(paragraphHumanResult);

        paragraphComputerResult.textContent = "Computer's Choice: " + computerChoice;
        resultsDiv.appendChild(paragraphComputerResult);

        if (humanChoice.toLowerCase() == "rock") {
            if (computerChoice == "Paper") {
                resultsDiv.appendChild(document.createTextNode("You lose! Paper beats Rock."));
                ++computerScore;
            }
            else if (computerChoice == "Scissors") {
                resultsDiv.appendChild(document.createTextNode("You win! Rock beats Sciccors!"));
                ++humanScore;
            }
            else {
                resultsDiv.appendChild(document.createTextNode("It's a tie!"));
            }
        }

        else if (humanChoice.toLowerCase() == "paper") {
            if (computerChoice == "Rock") {
                resultsDiv.appendChild(document.createTextNode("You Win! Paper beats Rock."));
                ++humanScore;
            }
            else if (computerChoice == "Scissors") {
                resultsDiv.appendChild(document.createTextNode("You lose! Sciccors beats paper."));
                ++computerScore;
            }
            else {
                resultsDiv.appendChild(document.createTextNode("It's a tie!"));
            }
        }

        else {
            if (computerChoice == "Rock") {
                resultsDiv.appendChild(document.createTextNode("You lose! Rock beats Scissors."));
                ++computerScore;
            }
            else if (computerChoice == "Paper") {
                resultsDiv.appendChild(document.createTextNode("You win! Scissors beat Paper!"));
                ++humanScore;
            }
            else {
                resultsDiv.appendChild(document.createTextNode("It's a tie!"));
            }
        }
    }
    scoreDiv.textContent = "Player Score: " + humanScore + " | Computer Score: " + computerScore;

    if (humanScore === 5 || computerScore === 5) {
        const newParagraph = document.createElement('p');
        newParagraph.style.fontSize = '40px';

        if (humanScore > computerScore) {
            newParagraph.textContent = "You win the game!";
            resultsDiv.appendChild(newParagraph);
        }
        else {
            newParagraph.textContent = "Computer wins the game!";
            resultsDiv.appendChild(newParagraph);
        }

        resetButton.style.display = "block";
        resetButton.addEventListener('click', () => {
            humanScore = 0;
            computerScore = 0;
            scoreDiv.textContent = "Human: 0 | Computer: 0";
            resultsDiv.textContent = "Choose your weapon!";
            resetButton.style.display = "none";
        });
    }
}

const buttons = document.querySelectorAll('.choice');
const resultsDiv = document.querySelector('#result');
const paragraphHumanResult = document.createElement('p');
const paragraphComputerResult = document.createElement('p');
const scoreDiv = document.querySelector('#score');
const resetButton = document.querySelector('#reset');



buttons.forEach((button) => {
  button.addEventListener('click', () => {
   playGame(button.id);
  });
});

function getHumanChoice() {
    var choice;
    // choice = prompt("Please enter your choice (Rock, Paper, or Scissors): ", choice)
    return choice;
}

function getComputerChoice(compChoice) {
    const randChoice = Math.floor(Math.random() * choices.length);
    return compChoice[randChoice];
}