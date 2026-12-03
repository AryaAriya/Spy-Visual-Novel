function drawMusicTarget() {
                           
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

  let cx = 860;
  let cy = 65;
  stroke('#A94438');
  strokeWeight(3);
  noFill();

  circle(cx, cy, 330);
  circle(cx, cy, 440);
  circle(cx, cy, 550);
  circle(cx, cy, 660);

  line(cx, 0, cx, cy + 165);
  line(cx - 165, cy, cx + 165, cy);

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

  noStroke();
  fill('#F1E4C8');
  textFont(uiFontBold);
  textSize(44);
  textAlign(CENTER, CENTER);
  text('Soundtrack', cx, cy + 5);

  fill('#192B40');
  noStroke();
  rect(40, 405, 800, 235);

  fill('#F1E4C8');
  textAlign(LEFT, TOP);
  textSize(17.5);
  textLeading(23);

  let tx = 58;
  let ty = 423;

  text('Music: Codename Dougwood by Shane Ivers - https://www.silvermansound.com', tx, ty);
  text('Music: Opening Move by Shane Ivers - https://www.silvermansound.com', tx, ty + 35);

  let hitmanCredit =
    '"Hitman" Kevin MacLeod (incompetech.com)\n' +
    'Licensed under Creative Commons: By Attribution 4.0 License\n' +
    'http://creativecommons.org/licenses/by/4.0/';
  text(hitmanCredit, tx, ty + 70);

  let feralCredit =
    '"Feral Chase" Kevin MacLeod (incompetech.com)\n' +
    'Licensed under Creative Commons: By Attribution 4.0 License\n' +
    'http://creativecommons.org/licenses/by/4.0/';
  text(feralCredit, tx, ty + 150);
}