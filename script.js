let turnO=true;
let gameOver=false;
let clickCount=0;
const winPattern=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
];

let buttons=document.querySelectorAll(".cell");
let gameStatus=document.querySelector(".status");
let newGameBtn=document.querySelector(".new-game");
let resetGameBtn=document.querySelector(".reset-game");

buttons.forEach((button)=>{
    button.addEventListener("click",()=>{
        if(gameOver || button.disabled) return;
        button.innerText=turnO ? "O" : "X";
        button.disabled=true;
        clickCount++;
        turnO=!turnO;
        isWinner();
        if(!gameOver && clickCount===9){
            declareDraw();
        }

        if(!gameOver){
            gameStatus.innerText=turnO ? "O's Turn" : "X's Turn";
        }
    });
});

const isWinner=()=>{
    for(let pattern of winPattern){
        let pos1val=buttons[pattern[0]].innerText;
        let pos2val=buttons[pattern[1]].innerText;
        let pos3val=buttons[pattern[2]].innerText;

        if(pos1val!=="" && pos1val===pos2val && pos2val===pos3val){
            gameOver=true;
            gameStatus.innerText=pos1val+" Wins!";

            buttons.forEach((button)=>{
                button.disabled=true;
            });
            newGameBtn.hidden=false;
            return;
        }
    }
};

const declareDraw=()=>{
    gameOver=true;
    gameStatus.innerText="It's a Draw!";
    newGameBtn.hidden=false;
};
const startNewGame=()=>{
    buttons.forEach((button)=>{
        button.innerText="";
        button.disabled=false;
    });
    turnO=true;
    gameOver=false;
    clickCount=0;
    gameStatus.innerText="O's Turn";
    newGameBtn.hidden=true;
};
const resetGame=()=>{
    startNewGame();
};
newGameBtn.addEventListener("click",startNewGame);
resetGameBtn.addEventListener("click",resetGame);
