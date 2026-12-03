function drawMusicEye() {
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

  let eyeX = 890;
  let eyeY = 205;

  noFill();
  stroke('#F1E4C8');
  strokeWeight(4.5);
  ellipse(eyeX, eyeY, 595, 225);

  stroke('#A94438');
  strokeWeight(3.5);
  circle(eyeX, eyeY, 210);

  noStroke();
  fill('#D4A544');
  circle(eyeX, eyeY, 108);

  fill('#192B40');
  circle(eyeX, eyeY, 48);

  fill('#192B40');
  noStroke();
  rect(40, 345, 710, 295);

  fill('#F1E4C8');
  textFont(uiFontBold);
  textAlign(LEFT, TOP);
  textSize(16.5);
  textStyle(BOLD);
  textLeading(20);

  let tx = 56;
  let ty = 362;

  let missionCredit =
    '"A Mission" Kevin MacLeod (incompetech.com)\n' +
    'Licensed under Creative Commons: By Attribution 4.0 License\n' +
    'http://creativecommons.org/';
  text(missionCredit, tx, ty);

  let covertCredit =
    '"Covert Affair" Kevin MacLeod (incompetech.com)\n' +
    'Licensed under Creative Commons: By Attribution 4.0 License\n' +
    'http://creativecommons.org';
  text(covertCredit, tx, ty + 68);

  let hiddenCredit =
    '"Hidden Agenda" Kevin MacLeod (incompetech.com)\n' +
    'Licensed under Creative Commons: By Attribution 4.0 License\n' +
    'http://creativecommons.org/';
  text(hiddenCredit, tx, ty + 136);

  let coolCredit =
    '"Cool Vibes" Kevin MacLeod (incompetech.com)\n' +
    'Licensed under Creative Commons: By Attribution 4.0 License\n' +
    'http://creativecommons.org/';
  text(coolCredit, tx, ty + 204);
}