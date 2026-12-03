function drawtheEnd() {
  background("#F1E4C8");

  noFill();
  stroke("#192B40");
  strokeWeight(3);
  rect(28, 28, 1224, 664);

  strokeWeight(1);
  rect(36, 36, 1208, 648);

  noStroke();
  fill("#192B40");
  rect(28, 28, 1224, 36);

  textSize(13);
  textFont(uiFontBold);
  fill("#F1E4C8");
  textAlign(LEFT, CENTER);
  text("CONSORTIUM OF ACTION, STRATEGY, TACTICS, LAW AND ENFORCEMENT", 48, 46);

  fill("#D4A544");
  textAlign(RIGHT, CENTER);
  text("DOSSIER NO. 0715-CHI  //  CLEARANCE: LEVEL 5", 1232, 46);

  stroke(25, 43, 64, 22);
  strokeWeight(1);
  for (let y = 110; y < 650; y += 34) {
    line(65, y, 660, y);
  }

  noStroke();
  textFont(uiFontBold);
  textAlign(LEFT, CENTER);
  fill("#A94438");
  textSize(16);
  text("C.A.S.T.L.E.  //  CASE FILE CLOSED", 75, 130);

  fill("#A94438");
  rect(75, 155, 490, 12);

  textSize(112);
  fill("#343638");
  text("THE END", 81, 246);
  fill("#192B40");
  text("THE END", 75, 240);

  fill("#D4A544");
  rect(75, 325, 490, 5);

  textFont(uiFontBold);
  textSize(14);
  fill("#A94438");
  text("OPERATIVE:", 75, 365);
  text("LOCATION:", 75, 397);
  text("OBJECTIVE:", 75, 429);
  text("STATUS:", 75, 461);

  fill("#192B40");
  text("DUSTIN HOFFMANN (CODENAME: CAMELOT)", 195, 365);
  text("CHICAGO, ILLINOIS — JULY 2015", 195, 397);
  text("S.C.Y.T.H.E. SATELLITE NEUTRALIZATION", 195, 429);
  text("ACCOMPLISHED PRIOR TO CURFEW", 195, 461);

  fill("#D4A544");
  rect(75, 505, 340, 5);

  textSize(18);
  textFont(uiFontBold);
  fill("#192B40");
  text("If you're a C.A.S.T.L.E. agent, it's what you do.", 75, 538);

  noFill();
  stroke("#A94438");
  strokeWeight(4);
  rect(75, 585, 320, 48);
  strokeWeight(1.5);
  rect(81, 591, 308, 36);

  noStroke();
  fill("#A94438");
  textSize(20);
  textAlign(CENTER, CENTER);
  text("DECLASSIFIED  //  CLOSED", 235, 609);

  stroke(25, 43, 64, 45);
  strokeWeight(2);
  line(690, 95, 690, 645);

  noStroke();
  fill(25, 43, 64, 25);
  ellipse(978, 373, 470, 470);

  fill("#F1E4C8");
  stroke("#343638");
  strokeWeight(5);
  ellipse(970, 365, 470, 470);

  strokeWeight(4);
  ellipse(970, 365, 338, 338);

  stroke("#343638");
  strokeWeight(2.5);
  noFill();

  line(801, 365, 1139, 365);
  line(970, 196, 970, 534);

  ellipse(970, 365, 160, 338);
  ellipse(970, 365, 278, 338);

  arc(970, 205, 355, 228, radians(28), radians(152));
  arc(970, 525, 355, 228, radians(208), radians(332));

  noStroke();
  fill("#343638");

  rect(908, 268, 124, 28);

  rect(908, 245, 30, 25);
  rect(955, 245, 30, 25);
  rect(1002, 245, 30, 25);

  fill("#F1E4C8");
  rect(923, 298, 94, 144);
  fill("#343638");
  rect(933, 302, 74, 138);

  rect(904, 441, 132, 24);
  rect(889, 465, 162, 24);

  fill("#D4A544");
  ellipse(768, 365, 30, 30);
  ellipse(1172, 365, 30, 30);

  textSize(42);
  textAlign(CENTER, CENTER);
  fill("#343638");

  text("C", 792, 463);
  text(".", 816, 493);
  text("A", 844, 522);
  text(".", 876, 543);
  text("S", 912, 558);
  text(".", 945, 565);
  text("T", 982, 566);
  text(".", 1016, 561);
  text("L", 1052, 548);
  text(".", 1082, 529);
  text("E", 1112, 502);
  text(".", 1136, 474);

  noStroke();
  fill("#192B40");
  textFont(uiFontBold);
  textSize(13);
  textAlign(RIGHT, CENTER);
  text("MISSION COMPLETE  /  CHICAGO 2015", 1232, 668);
}
