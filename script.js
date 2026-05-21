// Screens
const welcomeScreen = document.getElementById('welcomeScreen');
const instructionsScreen = document.getElementById('instructionsScreen');
const modeScreen = document.getElementById('modeScreen');
const playerSelectScreen = document.getElementById('playerSelectScreen');
const gameScreen = document.getElementById('gameScreen');

// Buttons
const welcomeNext = document.getElementById('welcomeNext');
const instructionsNext = document.getElementById('instructionsNext');
const selectBtn = document.getElementById('selectBtn');
const resetButton = document.getElementById('reset');
const classicBtn = document.getElementById('classicBtn');
const twistBtn = document.getElementById('twistBtn');

// Player selection
const playerTitle = document.getElementById('playerTitle');
const shapeOptions = document.querySelectorAll('.shapeOption');
const colorOptions = document.querySelectorAll('.colorOption');

// Game elements
const boardElement = document.getElementById('board');
const turnDisplay = document.getElementById('turn');
const timerDisplay = document.getElementById('timerDisplay');
const winnerPop = document.getElementById('winnerPop');

let playerShapes = [];
let playerColors = [];
let selectingPlayer = 0;
let selectedShape = null;
let selectedColor = null;

let boardSize = 3;
let gameState = [];
let moveQueue = [];
let currentPlayer = 0;
let gameOver = false;
let timer;
let timeLeft = 10;
let mode = ''; // 'classic' or 'twist'

// ------------------- Screen Navigation -------------------

// Welcome → Instructions
welcomeNext.addEventListener('click', ()=>{
    welcomeScreen.style.display='none';
    instructionsScreen.style.display='flex';
});

// Instructions → Mode Selection
instructionsNext.addEventListener('click', ()=>{
    instructionsScreen.style.display='none';
    modeScreen.style.display='flex';
});

// Mode Selection
classicBtn.addEventListener('click', ()=>{
    mode = 'classic';
    modeScreen.style.display='none';
    playerSelectScreen.style.display='none';
    gameScreen.style.display='flex';
    initClassicGame();
});

twistBtn.addEventListener('click', ()=>{
    mode = 'twist';
    modeScreen.style.display='none';
    playerSelectScreen.style.display='flex';
    selectingPlayer = 0;
    playerTitle.textContent = "Player 1: Choose your shape and color";
});

// ------------------- Game Initialization -------------------

function initClassicGame(){
    playerShapes = ['X','O'];
    playerColors = ['red','blue'];
    selectingPlayer = 2; // skip selection
    currentPlayer = 0;
    gameOver = false;
    timeLeft = 10;
    initBoard();
    updateTurnDisplay();
    startTimer();
}

// ------------------- Player Shape/Color Selection -------------------

shapeOptions.forEach(el=>{
    el.addEventListener('click', ()=>{
        selectedShape = el.dataset.shape;
        shapeOptions.forEach(s=>s.style.border='2px solid #333');
        el.style.border='3px solid gold';
    });
});

colorOptions.forEach(el=>{
    el.addEventListener('click', ()=>{
        selectedColor = el.dataset.color;
        colorOptions.forEach(c=>c.style.border='2px solid #333');
        el.style.border='3px solid gold';
    });
});

selectBtn.addEventListener('click', ()=>{
    if(!selectedShape || !selectedColor){
        alert("Select both shape and color!");
        return;
    }

    // Prevent duplicate selection
    if(selectingPlayer===1){
        if(playerShapes[0]===selectedShape && playerColors[0]===selectedColor){
            alert("Already selected by Player 1! Choose another.");
            return;
        }
    }

    playerShapes[selectingPlayer] = selectedShape;
    playerColors[selectingPlayer] = selectedColor;

    selectingPlayer++;
    selectedShape=null;
    selectedColor=null;
    shapeOptions.forEach(s=>s.style.border='2px solid #333');
    colorOptions.forEach(c=>c.style.border='2px solid #333');

    if(selectingPlayer===1){
        playerTitle.textContent="Player 2: Choose your shape and color";
    } else {
        // Both players selected
        playerSelectScreen.style.display='none';
        gameScreen.style.display='flex';
        currentPlayer = 0;
        gameOver = false;
        initBoard();
        updateTurnDisplay();
        startTimer();
    }
});

// ------------------- Board & Gameplay -------------------

function initBoard(){
    boardElement.innerHTML='';
    gameState = Array(boardSize*boardSize).fill(null);
    moveQueue=[];
    for(let i=0;i<boardSize*boardSize;i++){
        const cell = document.createElement('div');
        cell.classList.add('cell');
        cell.dataset.index=i;
        cell.addEventListener('click', ()=>handleClick(i));
        boardElement.appendChild(cell);
    }
}

function updateTurnDisplay(){
    turnDisplay.textContent=`Player ${currentPlayer+1}'s Turn`;
    timerDisplay.textContent=`${timeLeft}s`;
}

// Timer
function startTimer(){
    clearInterval(timer);
    timeLeft=10;
    timerDisplay.textContent=`${timeLeft}s`;
    timer=setInterval(()=>{
        timeLeft--;
        timerDisplay.textContent=`${timeLeft}s`;
        if(timeLeft<=0){
            removeRandomPiece(currentPlayer);
            currentPlayer=1-currentPlayer;
            timeLeft=10;
            updateTurnDisplay();
        }
    },1000);
}

// Handle click
function handleClick(index){
    if(gameOver) return;
    if(gameState[index]!==null) return;

    placeMove(index,currentPlayer);

    if(checkWinner(currentPlayer)){
        gameOver=true;
        showWinner(currentPlayer);
        return;
    }

    currentPlayer=1-currentPlayer;
    timeLeft=10;
    updateTurnDisplay();
}

// Place move
function placeMove(index, player){
    gameState[index]=player;
    const cell = boardElement.children[index];
    if(mode==='classic'){
        cell.textContent = playerShapes[player]; // X/O
        cell.style.color = playerColors[player];
    } else {
        cell.textContent = playerShapes[player]; // shape
        cell.style.color = playerColors[player]; // color
    }
    moveQueue.push({index,player});
}

// Check winner
function checkWinner(player){
    const combos=[
        [0,1,2],[3,4,5],[6,7,8],
        [0,3,6],[1,4,7],[2,5,8],
        [0,4,8],[2,4,6]
    ];
    return combos.some(c=>c.every(i=>gameState[i]===player));
}

// ------------------- Rolling Mechanic -------------------

// Remove 2 random pieces per player when board full
setInterval(()=>{
    if(gameOver) return;
    if(!gameState.includes(null)){
        const player0Indices = gameState.map((p,i)=>p===0?i:null).filter(i=>i!==null);
        const player1Indices = gameState.map((p,i)=>p===1?i:null).filter(i=>i!==null);

        removeRandomPieces(player0Indices,2);
        removeRandomPieces(player1Indices,2);
    }
},1000);

function removeRandomPieces(indices,n){
    if(indices.length===0) return;
    const toRemove = [];
    while(toRemove.length < n && indices.length>0){
        const rand = Math.floor(Math.random()*indices.length);
        toRemove.push(indices.splice(rand,1)[0]);
    }
    toRemove.forEach(i=>{
        gameState[i]=null;
        const cell = boardElement.children[i];
        cell.style.opacity='0';
        setTimeout(()=>{
            cell.textContent='';
            cell.style.opacity='1';
        },300);
        moveQueue = moveQueue.filter(m=>m.index !== i);
    });
}

// Remove random piece if timer runs out
function removeRandomPiece(player){
    const indices = gameState.map((p,i)=>p===player?i:null).filter(i=>i!==null);
    if(indices.length===0) return;
    const rand = indices[Math.floor(Math.random()*indices.length)];
    gameState[rand]=null;
    const cell = boardElement.children[rand];
    cell.textContent='';
}

// ------------------- Winner Pop -------------------

function showWinner(player){
    clearInterval(timer);
    winnerPop.textContent=`Player ${player+1} Wins!`;
    winnerPop.style.display='block';
    winnerPop.style.color = playerColors[player];
    setTimeout(()=>{
        winnerPop.style.display='none';
    },5000);
}

// ------------------- Restart -------------------

resetButton.addEventListener('click', ()=>{
    clearInterval(timer);
    gameOver=false;
    currentPlayer=0;
    timeLeft=10;
    winnerPop.style.display='none';
    boardElement.innerHTML='';
    playerSelectScreen.style.display='none';
    gameScreen.style.display='none';
    modeScreen.style.display='flex';
});
