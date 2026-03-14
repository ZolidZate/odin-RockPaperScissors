let humanChoice = getHumanChoice();
console.log("Human choice: ", humanChoice)

function getComputerChoice (){
    return Math.random();
}

let computerChoice = getComputerChoice() * 100;

if(computerChoice >= 0 && computerChoice <= 33.3){
    computerChoice = "Rock";
}

else if(computerChoice >= 33.4 && computerChoice <= 66.6){
    computerChoice = "Paper";
}

else{
    computerChoice = "Scissors";
}

console.log("Computer's Choice: ",computerChoice)

function getHumanChoice (){
    var choice;
    choice = prompt("Please enter your choice (Rock, Paper, or Scissors): ", choice)
    return choice;
}