let wires = [];
let clutter = [];
let clueIndex = 0;
let timeLeft = 45;
let wireState = "playing";
let lastTime;
let message = "";
let messageUntil = 0;

const targets = [
  {
    color:"#D4A544",
    name: "GOLD",
    symbol: "✺",
    clue: "Think Apollo. Greek Mythology. Sun God."
  },
  {
    color:"#69734C",
    name: "GREEN",
    symbol: "⸙",
    clue: "Kinda old folklore. Face hidden in leaves, vines growing everything, nature stuff. He's pretty much staring at you from medeival church walls or where my forever baseball enemies are...which is Wrigley. God, the Cubs are THE flubs."
  },
  {
    color:"#A94438",
    name: "RED",
    symbol: "⚰︎",
    clue: "Now this one's like most famous vampire of all time, Count Dracula. Classic vamp. Very old-school. Cape, castle, the whole deal."
  },
  {
    color:"#76A8C3",
    name: "LIGHT BLUE",
    symbol: "⚾︎",
    clue: "Remember the 2005 World Series that I watched on TV? The most epic one which was Game 2? One guy hit a grand slam and another got a walk-off home run that got them sweet victory. Most of the seats changed color over the years but two stayed the color of the sky. "
  },
  {
    color:"#F1E4C8",
    name: "CREAM",
    symbol: "♜",
    clue: "Now think of the Dark Knight. Batman's real superpower isn't money; it's planning. He always wins because he plans ahead and treats every fight like a chess game. Can you imagine him playing chess with the Joker? Now that would be exhausting, yet cool. The Riddler instead would be a better opponent..."
  },
  {
    color:"#192B40",
    name: "DARK BLUE",
    symbol: "✦",
    clue: "In Tolkien's world, not every wizard wears grey or white or brown. Two very mysterious wizards traveled far into the East. Their names are associated with a particular color. They're kind of obscure."
  },
];

function startWireMinigame(){
  makeWires();

  clueIndex = 0;
  timeLeft = 45;
  wireState = "playing";
  lastTime = millis();

  message = "";
  messageUntil = 0;

  gameState = "WIRE_GAME";
}

function makeWires(){
  wires = [];
  clutter = [];

  let positions = [
    [210, 300], [380, 200], [550, 370],
    [740, 220], [930, 350], [1080, 190]
  ];
  
  let wirePaths = [
  { 
    x1: 100, 
    y1: 220, 
  },
  { 
    x1: 120, 
    y1: 420,    
  },
  { 
    x1: 180,
    y1: 150,    
  },
  { 
    x1: 280, 
    y1: 490,   
  },
  { 
    x1: 450,
    y1: 130,  
  },
  {
    x1: 650, 
    y1: 500,    
  }
];

  for(let i = 0; i <targets.length; i++){
    wires.push({
      ...targets[i],
      ...wirePaths[i],
      x2: positions [i][0],
      y2: positions[i][1],
      found: false
    })
  }

  let clutterPaths = [
  { 
    x1: 80, 
    y1: 170,
    x2: 1150, 
    y2: 300, 
    color: "#49566B" 
  },
  { 
    x1: 100,
    y1: 470, 
    x2: 1100, 
    y2: 150,     
    color: "#65534b" 
  },
  { 
    x1: 150, 
    y1: 300,
    x2: 1150,
    y2: 450,  
    color: "#414c62"
  },
  { 
    x1: 90, 
    y1: 380, 
    x2: 1000, 
    y2: 250,
    color: "#526052" 
  },
  { 
    x1: 300, 
    y1: 120, 
    x2: 1180,
    y2: 480,
    color: "#705c68" 
   }
 ];
 clutter = clutterPaths; 
}

function drawHatch(){
  noStroke();
  fill("#D6C8A6");
  rect(60, 40, 1160, 650);

  fill(22, 28, 34);
  rect(77, 57, 1126, 616);

  for(let x of [70, 1210]){
    for(let y of [50, 680]){
      fill(150);
      circle(x, y, 10);
      stroke(45);
      line(x-3, y, x + 3, y);
      noStroke();
    }
  }

  fill("#B79A54");
  rect(90, 88, 300, 20);

  fill("#192B40");
  textSize(13);
  text("LOWER ACCESS COMPARTMENT // PANEL 01", 95, 105);

  fill("#B79A54");      
  rect(650, 63, 60, 50);

  let gx = 680.5;
  let gy = 85.835;
  let gr = 9.375;
  noFill();
  stroke(45, 45, 45);
  strokeWeight(0.4688);

  ellipse(gx, gy, gr * 2, gr * 2);
  line(gx, gy - gr, gx, gy + gr);
  line(gx - gr, gy, gx + gr, gy);

  ellipse(gx, gy, gr * 1.15, gr * 2);
  ellipse(gx, gy, gr * 0.48, gr * 2);

  arc(gx, gy - 7.0812, 13.3312, 3.9562, 0.12, PI - 0.12);
  arc(gx, gy + 7.0812, 13.3312, 3.9562, PI + 0.12, TWO_PI - 0.12);

  stroke(182, 68, 56);
  strokeWeight(0.4688);
  strokeCap(SQUARE);
  line(669.6688, 96.0413, 688.8312, 96.0413);

  stroke(45, 45, 45);
  strokeWeight(0.9375);
  strokeCap(SQUARE);
  line(660.9188, 77.2913, 678.625, 109.7913);

  fill(45, 45, 45);
  noStroke();
  beginShape();

  let outerSteps = 50;
   for (let i = 0; i <= outerSteps; i++) {
     let angle = map(i, 0, outerSteps, radians(217), radians(344));
     let x = 676.9562 + cos(angle) * 19.5812;
     let y = 87.085 + sin(angle) * 17.9188;
     vertex(x, y);
  }

  let innerSteps = 50;
   for (let i = 0; i <= innerSteps; i++) {
     let angle = map(i, 0, innerSteps, radians(344), radians(215));
     let x = 676.9562 + cos(angle) * 17.1875;
     let y = 88.1225 + sin(angle) * 17.1875;
     vertex(x, y);
  }
  endShape(CLOSE);

  fill(45, 45, 45);
  noStroke();
  textFont('Helvetica');
  textStyle(BOLD);
  textSize(3.6437);
  textAlign(LEFT, CENTER);
  text("S.C.Y.T.H.E.", 677.5812, 102.71);
}

function drawCompartment(){
  noStroke();
  fill('#485158');
  rect(90, 120, 1100, 405);

  stroke('#445057');
  strokeWeight(1);
  for(let x = 90; x<1190; x+=40){
    line(x, 120, x, 525);
  }

  fill('#506885');
  rect(850, 140, 250, 90);

  fill('#69734C');
  rect(850, 240, 250, 90);

  fill('#D6C8A6');
  rect(850, 340, 250, 110);

  noStroke();
  for(let i = 0; i <30; i++){
    let x = 115 + (i % 15) * 75;
    let y = i < 15 ? 145: 500;

    fill('#CCB67A80');
    circle(x, y, 20)
    fill('#D4A544');
    circle(x, y, 6);
  }

  fill("#69734C");
  circle(950, 170, 10);
  fill('#D4A544');
  circle(975, 170, 10);
  fill('#A94438');
  circle(1000, 170, 10);

  for(let i=0; i<8; i++){
    fill(i % 2 === 0 ? "#D4A544" : "#343638");
    rect(870 + i * 14, 400, 14, 18);
  }
}

function drawWirePath(w, yOffset = 0){
  let midX1 = lerp(w.x1, w.x2, 0.35);
  let midX2 = lerp(w.x1, w.x2, 0.65);

  beginShape();
  vertex(w.x1, w.y1 + yOffset);
  vertex(midX1, w.y1 + yOffset); // Horizontal run
  vertex(midX2, w.y2 + yOffset); // Diagonal jog
  vertex(w.x2, w.y2 + yOffset);  // Horizontal finish
  endShape();
}

function drawClutter() {
  // Background wires
  noFill();
  strokeCap(ROUND);
  strokeJoin(ROUND);

  for (let w of clutter) {
    stroke(w.color);
    strokeWeight(5);
    drawWirePath(w);

    stroke('#0f1419');
    strokeWeight(1.5);
    drawWirePath(w, -3);
  }
}
    
function drawTargetWires() {
   noFill();
   strokeCap(ROUND);
   strokeJoin(ROUND);

   for (let w of wires){
     stroke(w.color);
     strokeWeight(w.found ? 10 : 8);
     drawWirePath(w);
  
     // Highlight along the wire
     drawingContext.setLineDash([6, 6]);
     stroke(245, 238, 220, 140);
     strokeWeight(2);
     drawWirePath(w);
     drawingContext.setLineDash([]);
    
     // End connection
     noStroke();
     fill('#CCB67A');
     circle(w.x2, w.y2, 25);

     fill('#343638')
     circle(w.x2, w.y2, 20);

     fill(w.found ? "#F1E4C8": w.color);
     circle(w.x2, w.y2, 18);

     fill('#D4A244');
     circle(w.x2, w.y2, 8);

     stroke('#281E14');
     strokeWeight(1.5);
     line(w.x2 - 3, w.y2 - 2, w.x2 + 3, w.y2 + 2);
     noStroke();

     // Symbol marker
     fill(230);
     textAlign(CENTER, CENTER);
     textSize(18);
     fill("#343638");
     circle(w.x2, w.y2 - 30, 22);
     fill("#F1E4C8");
     text(w.symbol, w.x2, w.y2 - 31);

     // Small wire tag
     if (w.found) {
       fill('#F1E4C8');
       textSize(11);
       text("CUT", w.x2, w.y2 + 30);
     }
    noFill();
  }
  textAlign(LEFT, BASELINE);
}

function drawHUD(){
  fill("#20262B");
  rect(1030, 68, 150, 42);
  stroke('#B79A54');
  strokeWeight(3);
  rect(1030, 68, 150, 42);

  noStroke();
  fill(timeLeft <= 10 ? "#ff5555" : "#D4A544");
  textSize(30);
  textAlign(CENTER, CENTER);
  text("00:" + nf(ceil(timeLeft), 2), 1105, 90);


  textAlign(LEFT, BASELINE)
  fill(180);
  textSize(13);
  text("WIRES CUT: " + wires.filter(w => w.found).length + " / 6", 100, 545);
 
  for(let i = 0; i < 6; i++){
    fill(i < clueIndex ? "#D4A544" : "#485158");
    rect(100 + i * 48, 560, 38, 9)
  }
}

function drawDialogue(){
  fill("#F1E4C8");
  stroke("#343638");
  strokeWeight(2);
  rect(90, 585, 1100, 80);

  fill('#76A8C3');
  rect(90, 585, 1100, 18);

  fill("#192b40")
  rect(90, 585, 120, 18);

  noStroke();
  fill("#F1E4C8");
  textSize(13);
  text("HELENA:", 100, 600);

  fill("#192B40");
  textSize(14);

  if (wireState === "playing") {
    if (message !== "" && millis() < messageUntil) {
      drawWrappedText(message, 100, 625, 1100, 22);
    } else if (clueIndex < targets.length) {
      drawWrappedText(targets[clueIndex].clue, 100, 625, 1100, 22);
    } else {
      text("That's all of them!", 100, 625);
    }
  } else {
    text("...", 100, 625);
  }
}

function drawWrappedText(txt, x, y, maxWidth, lineHeight){
  let words = txt.split(" ");
  let currentLine = "";
  let lines = [];

  for(let word of words){
    let testLine = currentLine == "" ? word : currentLine + " " + word;

    if(textWidth(testLine) > maxWidth){
      lines.push(currentLine);
      currentLine = word;
    } else {
      currentLine = testLine;
    }
  }

  if(currentLine !== ""){
    lines.push(currentLine);
  }

  for(let i = 0; i < lines.length; i++){
    text(
      lines[i],
      x,
      y + i * lineHeight
    );
  }
}

function updateWireTimer() {
  if (wireState !== "playing") return;

  timeLeft -= (millis() - lastTime) / 1000;
  timeLeft = max(0, timeLeft);
  lastTime = millis();
 
  if (timeLeft <= 0) {
    finishFinalMinigame(false, timeLeft);
  }
}

function handleWireGameClick() {
  if (wireState !== "playing") return;

  let currentTarget = wires[clueIndex];
  if (!currentTarget) return;

  let d = dist(mouseX, mouseY, currentTarget.x2, currentTarget.y2);

  if (d < 20) {
    currentTarget.found = true;
    playSFX("satCut");
    clueIndex++;

    if (clueIndex >= targets.length) {
      finishFinalMinigame(true, timeLeft);
    }
  } else {
    message = "No, that's not the one!";
    messageUntil = millis() + 1200;
    playSFX("satNope");
  }
}