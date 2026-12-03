function drawTitleCard5() {

  let bgRed = color('#A94438');
  let barNavy = color('#192B40');
  let barSlate = color('#343638');
  let barBlue = color('#76A8C3');
  let barOlive = color('#69734C');
  let barGold = color('#D4A544');
  let cream = color('#F1E4C8');
  let shadowDark = color('#343638');

  background(bgRed);
  noStroke();

  let barX = 112;
  let barH = 44;

  fill(barNavy);
  rect(barX, 118, 702, barH);

  fill(barSlate);
  rect(barX, 206, 365, barH);

  fill(barBlue);
  rect(barX, 294, 530, barH);

  fill(barOlive);
  rect(barX, 386, 560, barH);

  fill(barGold);
  rect(barX, 478, 340, barH);

  fill(cream);
  rect(barX, 574, 782, barH);

  textFont(uiFontBold);
  textStyle(BOLD);
  textSize(56);
  textAlign(LEFT, TOP);

  let textX = 778;
  let lines = [
    { str: "ARM,", y: 192 },
    { str: "READY", y: 274 },
    { str: "TO", y: 356 },
    { str: "DISARM", y: 438 }
  ];

  fill(shadowDark);
  for (let line of lines) {
    text(line.str, textX + 4, line.y + 4);
  }

  fill(cream);
  for (let line of lines) {
    text(line.str, textX, line.y);
  }
 }
