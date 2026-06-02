let choices = document.querySelectorAll(".choice");
let compchoices = ["rock","paper","scissor"];

let result = document.querySelector("#result");

let userscore = document.querySelector("#user-score");
let compscore = document.querySelector("#comp-score");
let usercount = 0;
let compcount = 0;

let clickSound = new Audio('./sounds/click.wav');
let winSound = new Audio('./sounds/win.wav');
let loseSound = new Audio('./sounds/lose.wav');
let drawSound = new Audio('./sounds/draw.wav');

let maxcount = prompt("Target (1 to 25)");
while (
    isNaN(maxcount) ||
    maxcount < 1 ||
    maxcount > 25 ||
    maxcount.trim() === ""
) {
    maxcount = prompt("Please enter a number between 1 and 25");
}
let headcount = Number(maxcount);

let newgamebtn = document.querySelector("#btn");
let gameover = false;

for(let choice of choices){
    choice.addEventListener("click", () => {
        if(gameover) return;
        clickSound.currentTime = 0;
        clickSound.play();
        let userchoice = choice.getAttribute("id");
        console.log(`user choice => ${userchoice}`);
        let cchoice = compchoices[Math.floor(Math.random() * 3)];
        console.log(`computer choice => ${cchoice}`);
        playgame(userchoice,cchoice);
    })
};

const showWinner = (userwin,userchoice,compchoice) => {
    if(userwin){
        let player = 'User';
        result.innerText = `You Won. Your ${userchoice} beats ${compchoice}`;
        result.style.backgroundColor = 'green';
        winSound.currentTime = 0;
        winSound.play();
        usercount++;
        userscore.innerText = usercount;
        if(usercount == headcount){
            congrats(player);
        }

    }
    else{
        let player = 'Computer';
        result.innerText = `You Lose. ${compchoice} beats your ${userchoice}`;
        result.style.backgroundColor = 'red';
        loseSound.currentTime = 0;
        loseSound.play();
        compcount++;
        compscore.innerText = compcount;
        if(compcount == headcount){
            congrats(player);
        }
    }
}

const playgame = (userchoice,compchoice) => {
    let userwin;
    if(userchoice === compchoice){
        result.innerText = 'Game Draw';
        result.style.backgroundColor = '#02002a';
        drawSound.currentTime = 0;
        drawSound.play();
        return;
    }
    else if(userchoice === 'rock'){
        userwin = compchoice === 'scissor';
    }
    else if(userchoice === 'paper'){
        userwin = compchoice === 'rock';
    }
    else if(userchoice === 'scissor'){
        userwin = compchoice === 'paper';
    }
    else{
        userwin = false;
    }
    showWinner(userwin,userchoice,compchoice);
};

const congrats =(winner) => {
    console.log(`Congratulations. ${winner} Wins.`);
    newgamebtn.classList.remove('hide');
    result.innerText = `🎉 Congratulations! ${winner} Wins The Match`;
    result.style.backgroundColor = "purple";
    gameover = true;
}

const newgame = () => {
    usercount = 0;
    compcount = 0;

    userscore.innerText = 0;
    compscore.innerText = 0;

    result.innerText = 'Pick Your Move';
    result.style.backgroundColor = '#02002a';
    gameover = false;

    newgamebtn.classList.add('hide');

    maxcount = prompt("Target (1 to 25)");
    while (
    isNaN(maxcount) ||
    maxcount < 1 ||
    maxcount > 25 ||
    maxcount.trim() === ""
) {
    maxcount = prompt("Please enter a number between 1 and 25");
}   
    headcount = Number(maxcount);
}

newgamebtn.addEventListener("click",newgame);