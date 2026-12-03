function drawTitleCard3() {

  let bgNavy = color('#192B40');
  let darkSlate = color('#343638');
  let cream = color('#F1E4C8');
  let redAccent = color('#A94438');
  let irisGold = color('#D4A544');

  background(bgNavy);
  noStroke();

  fill(cream);
  textFont(uiFontBold);
  textStyle(BOLD);
  textSize(56);
  textAlign(CENTER, TOP);
  text("THE CAT’S OUT OF THE BAG", width / 2, 48);

  fill(darkSlate);

  rect(95, 175, 480, 165);

  push();
  translate(885, 250);
  rotate(radians(-4));
  rectMode(CENTER);
  rect(0, 0, 485, 165);
  pop();

  rect(95, 515, 485, 165);

  rect(635, 515, 485, 165);

  fill(redAccent);
  ellipse(635, 435, 215, 135);

  fill(cream);
  ellipse(620, 433, 210, 132);

  fill(irisGold);
  circle(620, 433, 100);

  fill(bgNavy);
  circle(620, 433, 46);
 }