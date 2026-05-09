const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const tileSize = 50;

let gameWon = false;
let roundMessage="";
let showRoundMessage = false;
const levels = [
    [
        [1,1,1,1,1,1,1,1,1,1,1,1],
        [1,0,0,0,1,0,0,0,0,0,2,1],
        [1,0,1,0,1,1,1,0,1,1,1,1],
        [1,0,1,0,0,0,1,0,1,0,0,1],
        [1,0,1,1,1,1,1,0,1,1,0,1],
        [1,0,0,0,0,0,1,0,0,0,0,1],
        [1,0,1,1,1,0,1,1,1,1,0,1],
        [1,0,0,0,1,0,0,0,0,1,0,1],
        [1,0,1,0,1,1,1,1,0,1,0,1],
        [1,0,1,0,0,0,0,1,0,0,0,1],
        [1,1,1,1,1,1,1,1,1,1,1,1],
],
[
    [1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,0,0,0,0,0,1,0,0,0,0,2,1],
    [1,0,1,1,1,0,1,1,1,1,1,0,1],
    [1,0,1,0,0,0,0,0,1,0,0,0,1],
    [1,0,1,0,1,1,1,1,1,0,1,1,1],
    [1,0,1,0,0,0,1,0,1,0,0,0,1],
    [1,1,1,0,1,0,1,0,1,1,1,0,1],
    [1,0,0,0,1,0,0,0,1,0,0,0,1],
    [1,0,1,1,1,1,1,1,1,1,1,0,1],
    [1,0,1,0,0,0,0,0,0,0,1,0,1],
    [1,0,0,0,1,1,1,1,0,1,1,0,1],
    [1,0,1,0,1,0,0,1,0,1,1,0,1],
    [1,0,1,0,1,0,0,0,0,0,0,0,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1],
],

    [
        [1,1,1,1,1,1,1,1,1,1,1,1,1],
        [1,0,0,0,1,0,0,0,0,0,1,2,1],
        [1,0,1,0,1,0,1,1,1,0,1,0,1],
        [1,0,1,0,0,0,1,0,0,0,1,0,1],
        [1,0,1,1,1,0,1,0,1,1,1,0,1],
        [1,0,0,0,1,0,0,0,1,0,0,0,1],
        [1,1,1,0,1,1,1,0,1,0,1,1,1],
        [1,0,0,0,0,0,1,0,1,0,0,0,1],
        [1,0,1,1,1,1,1,0,1,1,1,0,1],
        [1,0,1,0,0,0,0,0,0,0,1,0,1],
        [1,0,1,0,1,1,1,1,1,0,1,0,1],
        [1,0,1,0,0,0,0,0,1,0,1,0,1],
        [1,0,0,0,0,0,0,0,1,0,0,0,1],
        [1,1,1,1,1,1,1,1,1,1,1,1,1],
    ],

    [
        [1,1,1,1,1,1,1,1,1,1,1,1,1],
        [1,0,0,0,1,0,0,0,0,0,1,0,1],
        [1,0,1,0,1,0,1,0,1,0,1,0,1],
        [1,0,1,0,1,0,1,0,1,0,0,0,1],
        [1,0,1,1,1,0,1,0,1,1,1,0,1],
        [1,0,0,0,1,0,1,0,0,0,1,0,1],
        [1,1,1,0,1,0,1,1,1,0,1,0,1],
        [1,0,0,0,1,0,0,0,1,0,1,0,1],
        [1,0,1,0,1,1,1,0,1,0,1,0,1],
        [1,0,1,0,0,0,1,0,1,0,1,0,1],
        [1,0,1,1,1,0,1,0,1,0,1,1,1],
        [1,0,0,0,1,0,1,0,1,0,0,0,1],
        [1,0,0,0,1,0,0,0,1,0,0,2,1],
        [1,1,1,1,1,1,1,1,1,1,1,1,1],
    ],

    [
        [1,1,1,1,1,1,1,1,1,1,1,1],
        [1,0,0,0,1,0,0,0,0,0,0,1],
        [1,0,0,0,1,0,1,1,1,0,0,1],
        [1,0,1,0,1,0,1,0,1,0,0,1],
        [1,0,1,0,0,0,1,0,1,0,0,1],
        [1,0,1,1,1,0,1,0,1,1,1,1],
        [1,0,0,0,1,0,0,0,0,0,0,1],
        [1,1,1,1,1,1,1,1,1,0,0,1],
        [1,0,0,0,0,0,0,0,1,0,0,1],
        [1,0,1,1,1,1,1,0,1,0,0,1],
        [1,0,1,0,0,0,1,0,0,0,0,1],
        [1,0,1,0,1,0,1,1,1,1,1,1],
        [1,0,0,0,1,0,0,0,0,2,0,1],
        [1,1,1,1,1,1,1,1,1,1,1,1],
]
];

let level = 0;
let map = levels[level];

const floorImg = new Image();
floorImg.src = "./img/floor.png";

const wallImg = new Image();
wallImg.src = "./img/wall.png";

const playerImg = new Image();
playerImg.src = "./img/player.png";

const goalImg = new Image();
goalImg.src = "./img/goal.png";

function drawMap() {
    for (let row = 0; row < map.length; row++) {
        for (let col = 0; col < map[row].length; col++) {

            let x = col * tileSize;
            let y = row * tileSize;

            ctx.drawImage(floorImg, x, y, tileSize, tileSize);
            if (map[row][col] === 1) {

                ctx.drawImage(wallImg, x, y, tileSize, tileSize);
            }
            if(map[row][col] === 2) {
                ctx.drawImage(goalImg, x, y, tileSize, tileSize);
            }
        }
    }
}
let playerCol = 1, playerRow = 1;


function drawPlayer() {
    ctx.drawImage(playerImg,
        playerCol * tileSize,
        playerRow * tileSize,
        tileSize, tileSize);
}

document.addEventListener("keydown", function(event) {
    if (gameWon) return;

    let newRow = playerRow;
    let newCol = playerCol;

    if (event.key === "ArrowUp") {
        newRow--;
    }
    if (event.key === "ArrowDown") {
        newRow++;
    }
    if (event.key === "ArrowLeft") {
        newCol--;
    }
    if (event.key === "ArrowRight") {
        newCol++;
    }

    if (
        newRow >= 0 &&
        newRow < map.length &&
        newCol >= 0 &&
        newCol < map[0].length
    ) {
        if (map[newRow][newCol] !== 1) {
            playerRow = newRow;
            playerCol = newCol;


            if (map[newRow][newCol] === 2) {

                level++;

                if (level < levels.length) {

                    roundMessage="Round "+(level+1);
                    showRoundMessage = true;
                    drawGame();

                    setTimeout(()=>{
                        showRoundMessage = false;
                        map = levels[level];
                        playerRow = 1;
                        playerCol = 1;

                        drawGame();
                    },1500);

                } else {
                    gameWon = true;
                }
            }
        }
    }
    drawGame();
});

    function drawGame() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        drawMap();
        drawPlayer();

        if(showRoundMessage) {
            ctx.fillStyle = "black";
            ctx.font="40px Arial";
            ctx.fillText(roundMessage, 180, 250);
        }

        if (gameWon) {
            ctx.fillStyle = "black";
            ctx.font = "40px Arial";
            ctx.fillText("You win!", 180, 250);
        }
    }

window.onload = function() {
    drawGame();
};

