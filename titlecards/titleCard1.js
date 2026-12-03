function drawTitleCard1() {
  let bgNavy = color('#192B40');
  let cream = color('#F1E4C8');
  let redAccent = color('#A94438');
  let sunGold = color('#D4A544');

  background(bgNavy);
  noStroke();

  textFont(uiFontBold);
  textStyle(BOLD);

  fill('#F1E4C8');
  textSize(24);
  textAlign(LEFT, TOP);
  text("Downtown Chicago . 04:05 PM . July 2015", 35, 30);

  fill(redAccent);
  textSize(23);
  textAlign(RIGHT, TOP);
  text("A sweltering Thursday late afternoon", 1245, 75);

  // Main Title
  fill(cream);
  textSize(42);
  textAlign(LEFT, TOP);
  text("JUST", 35, 145);
  text("ANOTHER", 35, 195);

  fill(redAccent);
  textSize(54);
  text("THURSDAY...", 35, 290);

  fill(sunGold);
  circle(1035, 240, 250);

  fill(cream);

  rect(195, 405, 16, 105);
  rect(260, 405, 16, 105);
  quad(150, 510, 315, 510, 375, 720, 35, 720);
  fill(bgNavy);
  rect(35, 700, 305, 20);

  fill(cream);
  rect(590, 290, 18, 120);
  rect(655, 290, 18, 120);
  rect(545, 410, 150, 110);
  rect(520, 520, 275, 115);
  rect(470, 635, 415, 85);
  fill(redAccent);
  circle(505, 672, 22);

  fill(cream);
  beginShape();
  vertex(945, 520);
  vertex(1070, 435);
  vertex(1195, 520);
  vertex(1195, 720);
  vertex(945, 720);
  endShape(CLOSE);

  stroke(bgNavy);
  strokeWeight(10);
  line(945, 520, 1070, 605);
  line(1070, 605, 1195, 520);
  line(1070, 435, 1070, 505);
  noStroke();
 } 