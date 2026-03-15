let gameRound = 1;
const choices = ["Rock", "Paper", "Scissors"];

let humanScore = 0;
let computerScore = 0;

while (gameRound <= 5) {
    playGame();
    gameRound++;
}

function playGame() {
    

    let humanChoice = getHumanChoice();
    let computerChoice = getComputerChoice(choices);

    playRound(humanChoice, computerChoice);

    function playRound(humanChoice, computerChoice) {

        console.log("Human choice: ", humanChoice)
        console.log("Computer's Choice: ", computerChoice)

        if (humanChoice.toLowerCase() == "rock") {
            if (computerChoice == "Paper") {
                console.log("You lose! Paper beats Rock.")
                ++computerScore;
            }
            else if (computerChoice == "Scissors") {
                console.log("You win! Rock beats Sciccors!")
                ++humanScore;
            }
            else {
                console.log("It's a tie!")
            }
        }

        else if (humanChoice.toLowerCase() == "paper") {
            if (computerChoice == "Rock") {
                console.log("You Win! Paper beats Rock.")
                ++humanScore;
            }
            else if (computerChoice == "Scissors") {
                console.log("You lose! Sciccors beats paper.")
                ++computerScore;
            }
            else {
                console.log("It's a tie!")
            }
        }

        else {
            if (computerChoice == "Rock") {
                console.log("You lose! Rock beats Scissors.")
                ++computerScore;
            }
            else if (computerChoice == "Paper") {
                console.log("You win! Scissors beat Paper!")
                ++humanScore;
            }
            else {
                console.log("It's a tie!")
            }
        }
    }
    if(gameRound == 5){
        console.log("Player Score: ", humanScore)
        console.log("Computer Score: ", computerScore)
    }
}

function getHumanChoice() {
    var choice;
    choice = prompt("Please enter your choice (Rock, Paper, or Scissors): ", choice)
    return choice;
}

function getComputerChoice(compChoice) {
    const randChoice = Math.floor(Math.random() * choices.length);
    return compChoice[randChoice];
}