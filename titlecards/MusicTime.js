function drawMusicTime() {  
  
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

  let clockX = 185;
  let clockY = 395;

  noFill();
  stroke('#A94438');
  strokeWeight(3.5);
  circle(clockX, clockY, 370);
  circle(clockX, clockY, 310);

  stroke('#D4A544');
  strokeWeight(3.5);
  circle(clockX, clockY, 225);

  stroke('#F1E4C8');
  strokeWeight(3.5);
  for (let i = 0; i < 12; i++) {
    let angle = radians(i * 30);
    let r1 = 142;
    let r2 = 172;
    let x1 = clockX + cos(angle) * r1;
    let y1 = clockY + sin(angle) * r1;
    let x2 = clockX + cos(angle) * r2;
    let y2 = clockY + sin(angle) * r2;
    line(x1, y1, x2, y2);
  }

  stroke('#F1E4C8');
  strokeWeight(3.5);
  line(clockX, clockY, clockX - 65, clockY - 65); 

  stroke('#A94438');
  strokeWeight(3);
  line(clockX, clockY, clockX + 95, clockY + 35); 

  noStroke();
  fill('#D4A544');
  circle(clockX, clockY, 24);

  noFill();
  stroke('#A94438');
  strokeWeight(4.5);
  beginShape();
  vertex(390, 468);
  bezierVertex(460, 390, 620, 430, 755, 468); 
  bezierVertex(890, 505, 1080, 575, 1130, 490); 
  endShape();

  noStroke();
  fill('#D4A544');
  circle(390, 468, 22);
  circle(755, 468, 22);
  circle(1130, 490, 22);

  noStroke();
  fill('#D4A544');
  circle(390, 468, 22);
  circle(755, 468, 22);
  circle(1130, 490, 22);

  fill('#192B40');
  noStroke();
  rect(430, 75, 765, 195);

  fill('#F1E4C8');
  textFont(uiFontBold);
  textAlign(LEFT, TOP);
  textSize(17.5);
  textLeading(23);

  let tx = 448;
  let ty = 95;

  text('Music: Signs to Nowhere by Shane Ivers - https://www.silvermansound.com', tx, ty);
  text('Sleek Panther - https://fesliyanstudios.com', tx, ty + 35);
  text('Ticking - https://fesliyanstudios.com', tx, ty + 70);

  let studyCredit =
    '"Study And Relax" Kevin MacLeod (incompetech.com)\n' +
    'Licensed under Creative Commons: By Attribution 4.0 License\n' +
    'http://creativecommons.org/licenses/by/4.0/';
  text(studyCredit, tx, ty + 105);
}