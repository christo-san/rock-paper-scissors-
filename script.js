function getComputerChoice() {
    let RNG = Math.floor(Math.random() * 3);
    
    switch (RNG) {
        case 0: return 'rock';
        case 1: return 'paper';
        case 2: return 'scissor';
    }
}

let container = document.querySelector('.button_container');
var buttonClick = container.addEventListener("click", function(event) {
    
    var target = event.target;
    var handler;
    if (target.nodeName == "BUTTON" && (handler = target.getAttribute('id'))) {
        if (!isMidGame()) {
            newGame();
        } 
        playGame(handler);
    }
});

function getLabel(labelString) {
    let label = document.getElementById(labelString);
    if (labelString === "round") {
        let roundNum = Number.parseInt(label.textContent[label.textContent.length - 1]);
        return roundNum;
    } else {
        return label.textContent;
    }
}

function setLabel(label, message) {
    let choiceLabel = document.getElementById(label);
    choiceLabel.textContent = message;
}

function buttonSelected(humanChoice) {
   
}

function newGame() {
    setLabel("round", "Welcome to RPS");
    setLabel("human-wins", 0);
    setLabel("hal-wins", 0);
}

function isMidGame() {
    let humanScore = getLabel('human-wins');
    let computerScore = getLabel('hal-wins');

    if (humanScore == 5 || computerScore == 5) {
        return false;
    } else {
        return true
    }
}

function playRound(computerChoice, humanChoice) {
    const cChoice = computerChoice.toLowerCase();
    const hChoice = humanChoice.toLowerCase();

    setLabel("choice", hChoice);
    setLabel("response", cChoice);

    if (cChoice === hChoice) {
        return 'tie';
    } else if (cChoice == 'rock' && hChoice == 'paper') {
        return 'win';
    } else if (cChoice == 'rock' && hChoice == 'scissor') {
        return 'lose';
    } else if (cChoice == 'paper' && hChoice == 'rock') {
        return 'lose';
    } else if (cChoice == 'paper' && hChoice == 'scissor') {
        return 'win';
    } else if (cChoice == 'scissor' && hChoice == 'rock') {
        return 'win';
    } else if (cChoice == 'scissor' && hChoice == 'paper') {
        return 'lose';
    }
}

function playGame(humanChoice) {
    
    let humanScore = getLabel('human-wins');
    let computerScore = getLabel('hal-wins');

    if (humanScore < 5 && computerScore < 5) {
        let result = playRound(getComputerChoice(), humanChoice)

        switch (result) {
            case 'win': {
                setLabel("outcome", "You win")
                humanScore++;
                setLabel('human-wins', humanScore);
                break;
            }
            case 'lose': {
                setLabel("outcome", "HAL wins")
                computerScore++;
                setLabel('hal-wins', computerScore);
                break;
            }
            case 'tie': {
                setLabel("outcome", "tie")
                break;
            }
            default: {
                break;
            }
        }
    }
    if (humanScore == 5 || computerScore == 5) {
        if (humanScore > computerScore) {
            setLabel('outcome', "YOU WON! \n" + humanScore + "-" + computerScore);
        } else if (humanScore < computerScore) {
            setLabel('outcome', "You lost :( " + humanScore + "-" + computerScore);
        } else {
            setLabel('outcome', "Tied match \n"  + humanScore + "-" + computerScore);
        }
    }
}

document.addEventListener("DOMContentLoaded", function() {
    console.log("playing game");
    //playGame();
});

