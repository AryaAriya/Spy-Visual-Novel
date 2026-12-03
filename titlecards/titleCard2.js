function drawTitleCard2() {

  let bgBlue = color('#76A8C3');
  let darkSlate = color('#343638');
  let cream = color('#F1E4C8');
  let redAccent = color('#A94438');
  let irisGold = color('#D4A544');
  let pupilNavy = color('#192B40');

  background(bgBlue);
  noStroke();

  fill(darkSlate);

  push();
  translate(230, 415);
  rotate(radians(-33));
  rectMode(CENTER);
  rect(0, 0, 440, 430);
  pop();

  push();
  translate(840, 580);
  rotate(radians(-33));
  rectMode(CENTER);
  rect(0, 0, 560, 320);
  pop();

  fill(redAccent);
  ellipse(630, 368, 760, 315);

  fill(cream);
  ellipse(585, 360, 745, 310);

  fill(irisGold);
  circle(590, 360, 370);

  fill(pupilNavy);
  circle(590, 360, 175);

  textFont(uiFontBold);
  textStyle(BOLD);
  textAlign(RIGHT, TOP);

  fill(cream);
  textSize(56);
  text("The Girl Who", 1185, 42);

  fill(redAccent);
  textSize(68);
  text("Knew Too Much", 1215, 112);
 }