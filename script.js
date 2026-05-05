function getComputerChoice() {
    let RNG = Math.floor(Math.random() * 3);
    
    switch (RNG) {
        case 0: return 'rock';
        case 1: return 'paper';
        case 2: return 'scissor';
    }
}

function getHumanChoice() {
    return prompt("Select Rock+Paper+Scissors");
}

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

    if (label === "round") {
        choiceLabel.textContent = "Round " + message;
    } else {
        choiceLabel.textContent = message;
    }
}

function buttonSelected(humanChoice) {
    if (!isMidGame()) {
        newGame();
    } else {
        setLabel("round", getLabel('round') + 1);
    }
    playGame(humanChoice);
}

function newGame() {
    setLabel("round", 1);
    setLabel("win", 0);
    setLabel("loss", 0);
    setLabel("tie", 0);
}

function isMidGame() {
    let isMid = document.getElementById("round");
    let midText = isMid.textContent;
    
    let roundNum = Number.parseInt(midText[midText.length-1]);

    if (Number.isNaN(roundNum)) {
        return false
    } else if (roundNum === 5) {
        return false;
    } else {
        return true;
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
    let round = getLabel("round");
    let humanScore = getLabel('win');
    let computerScore = getLabel('loss');
    let tieScore = getLabel('tie');

    if (round <= 5) {
        let result = playRound(getComputerChoice(), humanChoice)

        switch (result) {
            case 'win': {
                setLabel("outcome", "You won")
                humanScore++;
                setLabel('win', humanScore);
                break;
            }
            case 'lose': {
                setLabel("outcome", "You lost")
                computerScore++;
                setLabel('loss', computerScore);
                break;
            }
            case 'tie': {
                setLabel("outcome", "Tied")
                tieScore++;
                setLabel('tie', tieScore);
                break;
            }
            default: {
                break;
            }
        }
    } 
    if (round === 5) {
        if (humanScore > computerScore) {
        setLabel('outcome', "YOU WON! \n" + humanScore + "-" + computerScore + "-" + tieScore);
        } else if (humanScore < computerScore) {
            setLabel('outcome', "You lost :( " + humanScore + "-" + computerScore + "-" + tieScore);
        } else {
            setLabel('outcome', "Tied match \n  + humanScore + "-" + computerScore + "-" + tieScore");
        }
    }
    
}

document.addEventListener("DOMContentLoaded", function() {
    console.log("playing game");
    //playGame();
});

