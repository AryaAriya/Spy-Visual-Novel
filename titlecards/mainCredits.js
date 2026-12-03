function drawmainCredits(){
  background('#343638');
  
  stroke('#192B40');                     
  strokeWeight(1.5);                     
  let startX = 65;                       
  let endX = 1215;                       
  let startY = 85;                       
  let endY = 635;                        
  let cols = 6;                          
  let rows = 4;    

  for (let i = 0; i <= cols; i++) {       
   let x = lerp(startX, endX, i / cols); 
   line(x, startY, x, endY);             
  }                                       
  for (let j = 0; j <= rows; j++) {       
   let y = lerp(startY, endY, j / rows); 
   line(startX, y, endX, y);             
  }                                       
 
  push();
  const cx = 445;
  const cy = 330;
  translate(cx, cy);

  noFill();
  stroke('#A94438');
  strokeWeight(3);
  circle(0, 0, 150);
  circle(0, 0, 260);
  circle(0, 0, 385);
  circle(0, 0, 415); 

  const outerR = 207.5; 
  for (let deg = 0; deg < 360; deg += 5) {
    let angle = radians(deg);
    let isCardinal = deg % 90 === 0;
    let isMajor = deg % 30 === 0;
    let isMedium = deg % 15 === 0;

    let innerOffset = 5;
    let outerOffset = 12;

    if (isCardinal) {
      stroke('#D4A544');
      strokeWeight(2.5);
      outerOffset = 22;
    } else if (isMajor) {
      stroke('#F1E4C8');
      strokeWeight(1.8);
      outerOffset = 16;
    } else if (isMedium) {
      stroke('#F1E4C8');
      strokeWeight(1.2);
      outerOffset = 12;
    } else {
      stroke(242, 234, 211, 120); 
      strokeWeight(1);
      outerOffset = 8;
    }

    let x1 = cos(angle) * (outerR + innerOffset);
    let y1 = sin(angle) * (outerR + innerOffset);
    let x2 = cos(angle) * (outerR + outerOffset);
    let y2 = sin(angle) * (outerR + outerOffset);
    line(x1, y1, x2, y2);
  }

   fill('#D4A544');
   noStroke();
   textAlign(CENTER, CENTER);
   textStyle(BOLD);
   textSize(14);

   stroke('#F1E4C8');
   strokeWeight(1.5);
   line(0, 0, -135, -260); 
   line(0, 0, -255, 115);  
   line(0, 0, 85, 225);    
   line(0, 0, 215, -90);   
  
  stroke('#D4A544');
  strokeWeight(2);
  const arrowAngle = radians(-163);
  const arrowLen = 285;
  const ax = cos(arrowAngle) * arrowLen;
  const ay = sin(arrowAngle) * arrowLen;
  line(0, 0, ax, ay);

  push();
  translate(ax, ay);
  rotate(arrowAngle);
  noFill();
  line(0, 0, -14, -8);
  line(0, 0, -14, 8);
  pop();

  fill('#F1E4C8');
  noStroke();
  beginShape();
  vertex(-18, -32);
  vertex(14, -22);
  vertex(18, 32);
  vertex(-14, 22);
  endShape(CLOSE);
  pop();

  stroke('#D4A544');         
  strokeWeight(3.5);         
  noFill();  

  line(40, 70, 165, 70);     
  line(40, 70, 40, 165);    

  line(1090, 55, 1215, 55);  
  line(1215, 55, 1215, 150); 

  line(40, 665, 165, 665);   
  line(40, 665, 40, 645);   

  line(1105, 665, 1230, 665);
  line(1230, 665, 1230, 645);
  
  const cardX = 560;
  const cardY = 95;
  const cardW = 540;
  const cardH = 445;

  noStroke();
  fill('#A94438');
  rect(cardX + 16, cardY + 16, cardW, cardH);

  fill('#F1E4C8');
  rect(cardX, cardY, cardW, cardH);

  fill('#192B40');
  rect(cardX + 14, cardY + 14, 345, 36);

  fill('#F1E4C8');
  textAlign(LEFT, CENTER);
  textStyle(NORMAL);
  textSize(19);
  text('PRODUCTION CREDITS', cardX + 26, cardY + 33);

  const credits = [
    { 
      role: 'STORY & SCRIPT WRITTEN BY', 
      name: 'ARYA ASWINI'
     },
    { role: 
      'UI/UX DESIGN BY', 
      name: 'ARYA ASWINI' 
    },
    { role: 'VISUAL DESIGN & ART BY', 
      name: 'ARYA ASWINI' 
    },
    { role: 'PROGRAMMING BY', 
      name: 'ARYA ASWINI' 
    }
  ];

  let curY = cardY + 80;
  for (let item of credits) {
    fill('#192B40');
    textStyle(NORMAL);
    textSize(14);
    text(item.role, cardX + 20, curY);

    textStyle(BOLD);
    textSize(21);
    text(item.name, cardX + 20, curY + 23);

    curY += 65;
  }

  stroke('#D4A544');
  strokeWeight(4);
  line(cardX + 20, cardY + 322, cardX + cardW - 45, cardY + 322);

  // Bottom Two-Column Credits
  noStroke();
  fill('#192B40');

  textStyle(NORMAL);
  textSize(14);
  text('BACKGROUND IMAGERY', cardX + 20, cardY + 345);
  text('SOUND EFFECTS', cardX + 300, cardY + 345);

  textSize(19);
  text('Pexels & Pixabay', cardX + 20, cardY + 368);
  text('Pixabay', cardX + 300, cardY + 368);

  textStyle(NORMAL);
  textSize(14);
  text('JOST FONT', cardX + 20, cardY + 402);
  text('NIMBUS SANS FONT', cardX + 300, cardY + 402);

  textStyle(BOLD);
  textSize(19);
  text('Google', cardX + 20, cardY + 425);
  text('dafontfree.io', cardX + 300, cardY + 425);

  const botX = 635;
  const botY = 582;
  const botW = 415;
  const botH = 68;

  fill('#A94438');
  rect(botX - 15, botY, 15, botH);

  fill('#F1E4C8');
  rect(botX, botY, botW, botH);

  fill('#192B40');
  textStyle(NORMAL);
  textSize(14);
  text('ENGINE & DEVELOPMENT', botX + 26, botY + 23);

  textStyle(BOLD);
  textSize(21);
  text('CREATED ON P5.JS', botX + 26, botY + 47);
}