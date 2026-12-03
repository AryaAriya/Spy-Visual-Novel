function drawTitleBadEnding() {
  let bgOlive = color('#69734C');
  let darkSlate = color('#343638');
  let cream = color('#F1E4C8');
  let navy = color('#192B40');
  let redAccent = color('#A94438');

  background(bgOlive);
  noStroke();

  fill(cream);
  textFont(uiFontBold);
  textStyle(BOLD);
  textSize(54);
  textAlign(LEFT, TOP);
  text("TECHNICALLY A", 20, 32);
  text("SUCCESS", 20, 102);

  fill(darkSlate);
  rect(0, 560, 1280, 55);
  rect(395, 615, 78, 105);
  rect(1035, 615, 78, 105);

  drawTrainCar(-15, 445, cream, navy);

  drawTrainCar(408, 445, cream, navy);

  push();
  translate(790, 365);
  rotate(radians(-16.5));
  rectMode(CENTER);

  fill(redAccent);
  noStroke();
  rect(0, 0, 675, 118);

  noFill();
  stroke(redAccent);
  strokeWeight(4);
  rect(0, 0, 725, 158);
  rect(0, 0, 775, 198);
  pop();
}

function drawTrainCar(x, y, bodyCol, winCol) {
  noStroke();
  fill(bodyCol);
  rect(x, y, 375, 115);

  fill(winCol);
  rect(x + 25, y + 25, 38, 90);   
  rect(x + 88, y + 25, 42, 34);   
  rect(x + 155, y + 25, 38, 90);  
  rect(x + 218, y + 25, 42, 34);  
  rect(x + 285, y + 25, 42, 34);  
 }
