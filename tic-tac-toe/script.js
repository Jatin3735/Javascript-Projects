let boxes = document.querySelectorAll(".box");
let msgcontainer = document.querySelector(".msgcontainer");
let msg = document.querySelector("#msg");
let newgame = document.querySelector("#newgame");
let resetgame = document.querySelector("#rstgame");

let choice = prompt("Player1 Symbol ? ( O or X )")?.toUpperCase();
if(choice !== 'O' && choice !== 'X'){
    choice = 'O';
}
let player1 = choice.toUpperCase();
let player2 = player1 === 'O' ? 'X' : 'O';

let turn = player1;
let count = 0;
let winnerfound = false;

const winnerPatterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6],
];

for(let box of boxes){
    box.addEventListener("click",()=>{
        count++;
        box.innerText = turn;
        if(turn === player1){
            box.style.color = '#845ec2';
            turn = player2;
        }
        else{
            box.style.color = '#4400b2'
            turn = player1; 
        }
        box.disabled = true;
        checkWinner();

        if(count === 9 && !winnerfound){
            msg.innerText = 'Game Draw.';
            msgcontainer.classList.remove('hide')
        }
        console.log(count);
    })
};

const disableboxes = () => {
    for(let box of boxes){
        box.disabled = true;
    }
}
const enableboxes = () => {
    for(let box of boxes){
        box.disabled = false;
        box.style.color = '';
        box.innerText = '';
    }
}
const showWinner = (winner) => {
    winnerfound = true;
    msg.innerText = `Congratulations, Winner is ${winner}`;
    msgcontainer.classList.remove('hide')
    disableboxes();
}
const checkWinner = () => {
    for(let winner of winnerPatterns){
        const [a,b,c] = winner;
        let pos1 = boxes[a].innerText
        let pos2 = boxes[b].innerText
        let pos3 = boxes[c].innerText
        if(pos1 !== '' && pos2 !== '' && pos3 !== ''){
            if(pos1 === pos2 && pos2 === pos3){
                showWinner(pos1);
                return;
            }
        }
    }
};

const rstgame = () => {
    winnerfound = false;
    count = 0;
    turn = player1;
    enableboxes();
    msgcontainer.classList.add('hide');
}

resetgame.addEventListener("click",rstgame);
newgame.addEventListener("click",rstgame);
