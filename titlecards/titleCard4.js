function drawTitleCard4() {

  let bgNavy = color('#192B40');
  let cream = color('#F1E4C8');
  let redAccent = color('#A94438');
  let shadowDark = color('#343638');

  background(bgNavy);

  noFill();
  stroke(redAccent);
  strokeWeight(4.5);
  let ringX = 310;
  let ringY = 185;
  circle(ringX, ringY, 64);
  circle(ringX, ringY, 102);
  circle(ringX, ringY, 140);

  noStroke();

  fill(shadowDark);
  rect(112, 185, 8, 175);
  rect(75, 515, 10, 205);

  fill(cream);
  rect(142, 0, 18, 185);
  rect(232, 0, 18, 185);

  rect(118, 185, 212, 175);

  rect(85, 515, 475, 205);

  fill(cream);
  textFont(uiFontBold);
  textStyle(BOLD);
  textSize(56);
  textAlign(LEFT, TOP);
  text("THE NEW", 108, 378);
  text("LOCATION", 108, 444);
 }
