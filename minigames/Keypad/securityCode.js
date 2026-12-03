const secretCode = "1962"

let enteredCode = "";

let secretMode = false;
let unlocked = false;
let isnowUnlocked = false;

let statusMessage = "ENTER PASSWORD";
let statusColor = "#343638";

let clueLevel = 1;
let failedAttempts = 0;
let screwRevealed = false;

const keys = [
  ["1", "2", "3"],
  ["4", "5", "6"],
  ["7", "8", "9"],
  ["CLR", "0", "ENT"]
];

let buttons = [];

const screwButtons = {
  x: 1170,
  y: 628,
  r: 13
};

function setupSecurityCode(){
  buttons = [];

  let startX = 790;
  let startY = 280;
  let btnWidth = 105;
  let btnHeight = 65;
  let gap = 15;

  for(let row = 0; row < 4; row ++){
    for(let col = 0; col <3; col++){
      buttons.push({
        label: keys[row][col],
        x: startX + col * (btnWidth + gap),
        y: startY + row * (btnHeight + gap),
        w: btnWidth,
        h:btnHeight
      })
    }
  }
}

function startSecurityCode(){
  enteredCode = "";
  secretMode = false;
  unlocked = false;
  isnowUnlocked = false;
  clueLevel = 0;
  failedAttempts = 0;
  screwRevealed = false;
  statusMessage = "AWAITING INPUT";
  statusColor = "#76A8C3";
  securityCodeReturnIndex = dialogueIndex + 1;
  setupSecurityCode();
  gameState = "SECURITY_CODE";
}

function drawSecurityCode(){ 
  background("#343638");
  drawNotes();
  drawPanel();
  drawDisplay();
  drawKeypad();
  drawScrews();
  if(screwRevealed){
    drawHiddenScrew();
  }
}

function drawPanel() {
  push();
  noStroke();
  fill("#0F1216")
  rect(740, 53, 480, 620);

  stroke('#192b40');
  strokeWeight(10);
  fill("#F1E4C8");
  rect(730, 35, 470, 620); 
  pop();
}

function drawDisplay() {

  let panelCenterX = 960;
  textAlign(CENTER, CENTER);

  fill('#D4A544');         
  rect(735, 40, 460, 70);

  drawScrews(760, 75);
  drawScrews(1170, 75);
  drawScrews(776, 628);

  push();
  noStroke();
  fill('#343638');
  textAlign(LEFT, CENTER);
  textSize(12);
  text("MOD. 62-B // SNATH SYSTEMS", 782, 628);
  pop();

  fill('#76A8C3');        
  rect(735, 110, 460, 10);

  push();
  stroke('#343638'); 
  strokeWeight(3);
  line(780, 227, 1150, 227);
  line(780, 235, 1150, 235);
  line(780, 243, 1150, 243);
  pop();

  fill('#C8B899')
  rect(765, 260, 400, 350);

  fill('#343638');
  textSize(20);
  text("BLDG MAINTENANCE", panelCenterX, 60);
  textSize(13);
  text("AUTHORIZED PERSONNEL ONLY", panelCenterX, 85);
 

  stroke('#343638');
  strokeWeight(7);
  if (!secretMode) {
    fill("#76A8C3");
  } else {
    fill("#A94438");
  }

  rect(780, 140, 370, 70);
  noStroke();
  
  fill("#F1E4C8");
  textSize(16);
  text(statusMessage, panelCenterX, 160);

  let displayCode = enteredCode.padEnd(4, "_").split("").join(" ");
 
  textSize(23);
  text(displayCode, panelCenterX, 180);
}

function drawKeypad(){
 if(!isnowUnlocked){
  for(let btn of buttons){
    let hovering =
     mouseX >= btn.x &&
     mouseX <= btn.x + btn.w &&
     mouseY >= btn.y &&
     mouseY <= btn.y + btn.h;

  if(btn.label === "CLR"){
    fill(hovering? "#C65B56": "#A94438");
  } else if (btn.label === "ENT"){
    fill(hovering? "#78916b": "#526b4a");
  } else {
    fill(hovering? "#8d7d62": "#E6DBC5");
  }

  noStroke();
  fill('#8d7d62')
  rect(btn.x + 5, btn.y + 5, btn.w, btn.h);

  if(btn.label === "CLR"){
    fill(hovering? "#C65B56": "#A94438");
  } else if (btn.label === "ENT") {
    fill(hovering? "#78916B": "#526B4A");
    } else {
     fill(hovering? "#dbd0bd": "#E6DBC5");
  }

  rect(btn.x, btn.y, btn.w, btn.h)

  fill('#343638');
  textSize(23);
  textAlign(CENTER, CENTER);
  text(btn.label, btn.x + btn.w/2, btn.y + btn.h/2);
 } 
} else {
    fill("#526B4A");
    rect(790, 610, 358, 45, 0);
    fill("#FFFFFF");
    textFont(uiFontBold);
    textSize(17);
    text("ACCESS GRANTED - CONTINUE", 969, 632);
  }
}

function drawScrews(x, y){
  push();
  stroke('#1C1E21');
  strokeWeight(3);
  fill('#DFD4B8');
  circle(x, y, 26);

  strokeWeight(4);
  line(x - 10, y, x + 10, y);
  pop();
}

function drawHiddenScrew(){
  let hovering = dist (
    mouseX,
    mouseY,
    screwButtons.x,
    screwButtons.y
  ) < screwButtons.r;

  push();
  stroke('#1C1E21');
  strokeWeight(3);
  fill(hovering? "#ffffff": "#DFD4B8");
  circle(screwButtons.x, screwButtons.y, screwButtons.r *2);

  strokeWeight(2);
   line(screwButtons.x -5,
   screwButtons.y - 5,
   screwButtons.x + 1,
   screwButtons.y + 5
 );

  noFill();
  strokeWeight(2.5);
  arc(
    screwButtons.x + 1,
    screwButtons.y - 5,
    12,
    7,
    PI,
    TWO_PI + 0.35
  );

  noStroke();
  fill("#1C1E21");
  circle(screwButtons.x + 2, screwButtons.y - 1.5, 2.8);

  stroke('#1C1E21');
  strokeWeight(2);
  line(
    screwButtons.x - 6,
    screwButtons.y + 1.5,
    screwButtons.x + 6,
    screwButtons.y + 1.5
  );
  pop();
}

function handleSecurityCodeInput(key) {
  if (isnowUnlocked) return;
  playSFX("keySound");
  // CLEAR BUTTON
  if (key === "CLR") {
    enteredCode = "";
    statusMessage = secretMode
      ? "ENTER PASSWORD"
      : "AUTHORIZED PERSONNEL ONLY";
    return;
  }

  // ENTER BUTTON
  if (key === "ENT") {
    if (!secretMode) {

     if (enteredCode === secretCode && clueLevel >= 4) {
          screwRevealed = true;
          statusMessage = "ACCESS DENIED";
          statusColor = "#526B4A";
          playSFX("keyWrong");
          return;
     }
    
     failedAttempts++;

     if (failedAttempts === 1){
          clueLevel = 1;
     } else if(failedAttempts === 2){
          clueLevel = 2;
     } else if(failedAttempts === 3){
          clueLevel = 3;
     } else if(failedAttempts == 4){
          clueLevel = 4;
     }
     statusMessage = "ACCESS DENIED";
     enteredCode = "";
     playSFX("keyWrong");
     return;
    }
    
    if(enteredCode === secretCode){
       unlocked = true;
       isnowUnlocked = true;
       statusMessage = "ACCESS GRANTED"
       statusColor = "#526B4A";
       playSFX("keyRight");
    } else {
       failedAttempts ++;
       statusMessage = "ACCESS DENIED";
       enteredCode = "";
       playSFX("keyWrong");
    }
    return; 
  }

  // NUMBER BUTTONS
  if (enteredCode.length < 4) {
    enteredCode += key;
  }
}

function handleSecurityCodeClick(){
  if(
    isnowUnlocked &&
    mouseX >= 780 &&
    mouseX <= 1128 &&
    mouseY >= 565 &&
    mouseY <= 630 
  ) {
    dialogueIndex = securityCodeReturnIndex;
    gameState = "DIALOGUE";
    showCurrentDialogue();
    return;
  }

if (!isnowUnlocked){
  for(let button of buttons){
   if(
       mouseX >= button.x &&
       mouseX <= button.x + button.w &&
       mouseY >= button.y &&
       mouseY <= button.y + button.h
    ) {
    handleSecurityCodeInput(button.label);
    return;
   }
  }
}

  if(
    screwRevealed && dist(
      mouseX,
      mouseY,
      screwButtons.x,
      screwButtons.y
    ) < screwButtons.r
  ){
    secretMode = true;
    enteredCode = "";
    statusMessage = "ENTER PASSCODE";
    statusColor = "#A94438";
    playSFX("keySecret");
    return;
  }
}

function drawNotes(){
  noStroke();
  fill('#0F1216');
  rect(38, 53, 480, 615);

  fill('#F1E4C8');
  rect(30, 35, 470, 620);
  
  fill('#192b40');
  textAlign(CENTER, CENTER);
  textSize(22);
  text("HELENA'S NOTES", 275, 62);

  stroke('#D7CCB8');
  for(let y=120; y<630; y+=32){
    line(60, y, 470, y);
  }
  noStroke();
  drawClues();
}

function drawClues(){
  if(clueLevel >= 1){
    fill("#343638");
    textAlign(LEFT, TOP);

    textSize(16);
    textStyle(uiFontBold);
    text("CLUE #1", 60, 100);
    textStyle(uiFont);
    text("The year a certain British spy first appeared in theaters.", 60, 135, 530);
  }

  if(clueLevel >= 2){
     fill("#343638");
     textStyle(uiFontBold);
     text("CLUE #2", 60, 198);
     textStyle(uiFont);
     text("Sean Connery.", 60, 231);
  }

  if(clueLevel >= 3){
     fill("#343638");
     textStyle(uiFontBold);
     text("CLUE #3", 60, 294);
     textStyle(uiFont);
     text("Dr. No", 60, 326);
  } 
  if(clueLevel >= 4){
     stroke("#A94438");
     strokeWeight(3);
     noFill();
     ellipse(165, 390, 110, 58);
     noStroke();
     fill("#A94438");
     textFont(uiFontBold);
     textSize(28);
     text("1962?", 120, 383);
  }

  if(screwRevealed){
    fill('#343638');
    textSize(16);
    textStyle(uiFont);
    text("The code is correct, so why isn't it working?", 60, 452);
    text("Hey, wait a minute...", 60, 488);
    text("There's something about the lower-right corner of the keypad.", 60, 522);
  }
}