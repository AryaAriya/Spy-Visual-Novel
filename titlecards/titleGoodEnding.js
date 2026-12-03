function drawTitleGoodEnding() {
  let bgSlate = color('#343638');
  let sunGold = color('#D4A544');
  let houseOlive = color('#69734C');
  let cream = color('#F1E4C8');

  background(bgSlate);
  noStroke();

  fill(sunGold);
  circle(155, 220, 225);

  fill(cream);
  textFont(uiFontBold);
  textStyle(BOLD);
  textSize(54);
  textAlign(LEFT, TOP);
  text("JUST", 56, 425);
  text("ANOTHER", 56, 495);
  text("DAY....", 56, 565);

  fill(cream);
  triangle(878, 125, 492, 445, 1265, 445);
  rect(565, 445, 622, 275);

  fill(houseOlive);
  triangle(862, 125, 476, 445, 1248, 445);
  rect(548, 445, 622, 275);
 }
