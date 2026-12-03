const panelW = 560;
const panelH = 620;

const leftX = 50;  
const rightX = 670;
const panelY = 50; 

const sceneW = 800;
const sceneH = 775;

const innerW = panelW - 10;
const innerH = panelH - 10;

const sceneScale = Math.min(innerW / sceneW, innerH /sceneH);  

const sceneOffsetX = (innerW - sceneW * sceneScale) / 2;
const sceneOffsetY = (innerH - sceneH * sceneScale) / 2;

let buildings = [
  {
    x: -30,
    w: 75,
    h: 350,
    layer: 'mid'
  },
  { x: 40, 
    w: 75,
    h: 345,
    layer: 'mid'  
  },
  { 
    x: 112,
    w: 62, 
    h: 380, 
    layer: 'back' },
  { 
    x: 168,
    w: 72, 
    h: 420, 
    layer: 'mid'  
  },
  { 
    x: 235, 
    w: 85,
    h: 255, 
    layer: 'mid'  
  },
  { 
    x: 315, 
    w: 72, 
    h: 330, 
    layer: 'back' 
  },
  { 
    x: 382,
    w: 65, 
    h: 375, 
    layer: 'mid'  
  },
  { 
    x: 460, 
    w: 75,
    h: 345,
    layer: 'mid'  
  }, 
  {
    x: 582, 
    w: 82,
    h: 335, 
    layer: 'back' 
  }, 
  { 
    x: 660, 
    w: 88, 
    h: 405, 
    layer: 'mid'  
  },
  {
    x: 735,
    w: 65, 
    h: 285, 
    layer: 'back'
  },
  {
    x: 788,
    w: 30,
    h: 430, 
    layer: 'mid'  
  } 
];

let differences = [
  {
    x: 0.25,
    y: 0.48,
    radius: 0.035,
    found: false
  },
  {               
    x: 0.30,      
    y: 0.66,      
    radius: 0.035,
    found: false  
  },              
  {               
    x: 0.788,      
    y: 0.884,      
    radius: 0.035,
    found: false                  
  }               
];

function setupSpotDifference() {
  for (let d of differences) {
    d.found = false;
  }
}

function drawSpotDifference() {
  push();
  rectMode(CORNER);
  ellipseMode(CENTER);
  textAlign(CENTER, BASELINE);
  textFont(uiFontBold);
  background("#26292c");

  drawSpotDiffPanel(leftX, panelY, true);
  drawSpotDiffPanel(rightX, panelY, false);

  fill("#FAF6EE");
  noStroke();
  textSize(20);
  text("FIND THE DIFFERENCES", 640, 30);

  textSize(15);
  text("SCENE A - CLICK ON THIS SIDE", leftX + panelW / 2, 692);
  text("SCENE B", rightX + panelW / 2, 692);

  drawProgress();
  pop();
}

function drawSpotDiffPanel(x, y, hasDifference) {  
  push();
  rectMode(CORNER);
  fill("#D4A544");
  stroke("FAF6EE");
  strokeWeight(2);
  rect(x, y, panelW, panelH);

  noStroke();
  fill("#A7C7D9");
  rect(x + 5, y + 5, innerW, innerH);

  drawingContext.save();
  drawingContext.beginPath();
  drawingContext.rect(x + 5, y + 5, innerW, innerH);
  drawingContext.clip();

  drawStreetPanel(x + 5, y + 5, hasDifference);

  drawingContext.restore();
  pop();
}


function drawStreetPanel(x, y, hasDifference){
  push();
  translate(x + sceneOffsetX, y + sceneOffsetY);
  scale(sceneScale);
  noStroke();

  fill("#D4A544");
  circle(670, 90, 100);

  noStroke();

  fill('#506885');
  rect(512, 110, 76, 380);
  rect(524, 86, 52, 26); 
  rect(537, 66, 26, 22);
  
  stroke(220, 230, 255, 180);
  strokeWeight(2);
  line(543, 66, 543, 28);
  line(556, 66, 556, 28);

  noStroke();
  for(let i = 0; i < buildings.length; i++){
    let b = buildings[i];
    if(b.layer === 'back'){
      fill("#6C86A1");
    } else {
      fill("#506885");
    }
    let topY = sceneH - 110 - b.h;
    rect(b.x, topY, b.w, b.h);

    let row = 0;
    for(let wy = topY + 15; wy < sceneH - 130; wy += 16){
      let col = 0;
      for(let wx = b.x + 10; wx < b.x + b.w - 12; wx += 14){
        if((row * 5 + col * 3 + i) % 4 === 0){
          fill(255, 215, 130, b.layer === 'mid' ? 210: 110);
          rect(wx, wy, 6, 9, 1);
        }
        col++;
      }
      row++;
    }
  }

  noStroke();
  let frontBuildings = [
    { 
      x: 0, 
      w: 140,
      h: 215, 
      col: '#F1E4C8',
      winCol: '#26292C', 
      cols: 4,
      rows: 5 
    },
    { 
      x: 135, 
      w: 135, 
      h: 170, 
      col: '#A94438',
      winCol: '#FAF6EE', 
      cols: 3, 
      rows: 5 
    },
    { 
      x: 270, 
      w: 130, 
      h: 245, 
      col: '#69734C',
      winCol: '#FAF6EE', 
      cols: 4, 
      rows: 5 
    },
    { 
      x: 400,
      w: 135, 
      h: 170, 
      col: '#D4A544', 
      winCol: '#26292C', 
      cols: 4, 
      rows: 7 
    },
    { 
      x: 536, 
      w: 185, 
      h: 210, 
      col: '#76A8C3', 
      winCol: '#FAF6EE', 
      cols: 3, 
      rows: 6 
    },
    { 
      x: 720, 
      w: 125, 
      h: 195, 
      col: '#A05D44', 
      winCol: '#FAF6EE', 
      cols: 4, 
      rows: 8 
    }
  ];

  let groundY = 485;

  for(let b of frontBuildings){
    let topY = groundY - b.h;

    noStroke();
    fill(25, 32, 43, 110);
    rect(
      b.x + 10,
      topY + 10,
      b.w,
      b.h
    );
  }

  for(let b of frontBuildings){
    let topY = groundY - b.h;

    fill(b.col);
    rect(b.x, topY, b.w, b.h);

    fill(b.winCol);
    let padX = 16;
    let padY = 18;
    let gapX = (b.w - padX * 2) / b.cols;
    let gapY = (b.h - padY * 2) / b.rows;
    let winW = gapX * 0.62;
    let winH = gapY * 0.52;

    for (let r = 0; r < b.rows; r++) {
      for (let c = 0; c < b.cols; c++) {
        let wx = b.x + padX + c * gapX + (gapX - winW) / 2;
        let wy = topY + padY + r * gapY;

        if(hasDifference && b.x === 135 && r === 1 && c ==1){
          continue;
        }
        rect(wx, wy, winW, winH);
     }
   }
 }

  fill('#c9c8c5')
  rect(0, 335, 120, 50);

  fill("#343638");
   for(let i = 0; i < 4; i++){
  rect(15 + i * 25, 348, 15, 16);
  }

  fill("#D4A544");
  rect(0, 342, 120, 8);

  let trackY = 395;

  fill("#7D6E5A");
  noStroke();
  for(let x = 60; x < sceneW; x += 70){
    rect(x, trackY + 15, 18, sceneH - trackY);
    stroke(18, 22, 32);
    strokeWeight(4);
    line(x - 15, trackY + 15, x + 9, trackY + 45);
    line(x + 33, trackY + 15, x + 9, trackY + 45);
    noStroke();
  }
  
  fill("#CCB67A");
  rect(0, trackY, sceneW, 18);

  fill(45, 52, 68);
  rect(0, trackY - 6, sceneW, 6);
  for(let x = 0; x < sceneW; x += 14){
    rect(x, trackY - 9, 8, 4);
  }
  
  noStroke();
  fill('#343638');
  rect(0, 490, sceneW, 110);

  fill('#bab8b9');
  rect(0, 485, sceneW, 12);

  fill('#bab8b9');
  rect(0, 600, sceneW, 175);
  fill('#9e9c9d');
  rect(0, 600, sceneW, 8);
  fill('#6c6c6c');          
  rect(0, 775, sceneW, 175);  

  stroke("#a6a4a5");
  strokeWeight(2);
  for(let sx = 0; sx < sceneW; sx += 80){
    line(sx, 608, sx, 775);
  }
  noStroke();

  drawPlanter(40, 665, 160);
  drawPlanter(580, 665, 180);
  drawTree(75, 485, 0.9);
  drawTree(235, 675, 1.05);
  drawTree(540, 485, 0.8);
  drawTree(545, 675, 1.0);
  drawTree(775, 775, 1.15);

  drawLamppost(285, 485, 1);
  drawLamppost(735, 485, 0.9);
  drawLamppost(110, 675, 1.1);

  drawBench(110, 745);

  push();
  translate(410, 715);
  drawHotDogStand(0, 0);
  scale(1.15);
  pop();

  fill(235, 185, 55);
  for(let x = 20; x < sceneW; x += 65){
    rect(x, 545, 35, 5, 2)
  }

  for(let x = 130; x < sceneW; x += 260){
    stroke(15, 18, 25);
    strokeWeight(4);
    line(x, 485, x, 420)
  }

  // Person 1: Commuter in puffer jacket, backpack & headphones looking at phone
  drawPedestrians(145, 488, 'puffer', '#2E6F73','#D4A544', 'phone', 1.0);
  // Person 2: Casual walker in hoodie, crossbody bag & sneakers with iced coffee
  drawPedestrians(340, 488, 'hoodie', '#E06D3B', '#FAF6EE', 'coffee', 0.96);
  // Person 3: Person in in slim suit jacket
  drawPedestrians(630, 745, 'buisness_suit', '#26292C', '#FAF6EE', 'earpiece', 1.03, hasDifference);// Suspicious S.C.Y.T.H.E henchman
  // Person 4: Pedestrian in cropped jacket, tote bag & messy bun
  drawPedestrians(655, 488, 'tote', '#C85A32', '#E5A93C', 'phone', 0.98);
  // Person 5: Person in baseball cap & messenger bag 
  drawPedestrians(765, 488, 'cap_jacket', '#5C6B73', '#E06D3B', 'none', 1.0);
  drawPedestrians(335, 720, 'hoodie', '#69734C', '#FAF6EE', 'coffee', 1.1);      // Waiting for hot dog
  drawPedestrians(485, 725, 'tote', '#2E6F73', '#D4A544', 'phone', 1.12);       // Walking past cart
  drawPedestrians(390, 488, 'cap_jacket', '#A94438', '#FAF6EE', 'none', 1.15);  
  drawPedestrians(190, 750, 'puffer', '#D4A544', '#26292C', 'phone', 1.15);     // Near bench
 
  if(hasDifference){
    drawCar(170, 520, '#0d0d0d', '#FAF6EE', '#26292C', 1.0);
  } else {
    drawCar(170, 520, '#E06D3B', '#FAF6EE', '#26292C', 1.0);
  }

  drawCar(580, 545, '#2E6F73', '#FAF6EE', '#26292C', 1.15);
  drawFoundMarkers();
  pop();
}

function drawPedestrians(x, groundY, style, mainCol, accentCol, prop, s, hasDifference = false) {
  push();
  translate(x, groundY);
  scale(s);
  noStroke();

  const cSkin = '#E8B89A';
  const cDark = '#26292C';
  const cSneaker = '#FAF6EE';

  // Striding legs with modern tapered pants & white sneakers
  fill(cDark);
  quad(-5, -24, -1, -24, -7, -3, -11, -3); // Back leg
  quad(1, -24, 5, -24, 9, -3, 5, -3);     // Front leg

  // White sneaker soles/accents
  fill(cSneaker);
  rect(-12, -3, 7, 3, 1);
  rect(4, -3, 7, 3, 1);

  if (style === 'puffer') {
    // Backpack behind torso
    fill(cDark);
    rect(-12, -50, 7, 20, 3);

    // Quilted puffer jacket torso
    fill(mainCol);
    rect(-9, -52, 18, 28, 5);
    // Horizontal puffer baffles
    stroke(cDark);
    strokeWeight(1.2);
    line(-8, -44, 8, -44);
    line(-8, -36, 8, -36);
    noStroke();

    // Head & Over-ear headphones
    fill(cSkin);
    circle(0, -60, 10);
    fill(accentCol);
    arc(0, -60, 12, 12, PI, TWO_PI); // Headphone band
    circle(-5.5, -60, 4.5);          // Ear cup

  } else if (style === 'hoodie') {
    // Casual modern hoodie
    fill(mainCol);
    quad(-8, -51, 8, -51, 10, -23, -10, -23);
    // Hood collar
    fill(accentCol);
    ellipse(0, -51, 12, 5);
    // Crossbody strap
    stroke(cDark);
    strokeWeight(2.5);
    line(-7, -50, 8, -28);
    noStroke();

    // Head & high bun
    fill(cSkin);
    circle(0, -59, 9.5);
    fill(cDark);
    circle(-4, -64, 5.5); // Hair bun

  } else if (style === 'buisness_suit') {
    // Suit jacket
    fill(mainCol);
    quad(-7.5, -52, 7.5, -52, 9, -22, -9, -22);
    // Crisp white shirt V-neck & thin tie
    fill(accentCol);
    triangle(-3.5, -52, 3.5, -52, 0, -39);
    fill('#E06D3B');
    rect(-1, -50, 2, 10);

    // Head & dark sunglasses
    fill(cSkin);
    circle(0, -60, 10);

    if(hasDifference){
      fill(cDark);
      rect(-5, -62, 4.5, 3, 1);
      rect(0.5, -62, 4.5, 3, 1);
      stroke(cDark);
      strokeWeight(1);
      line(-1, -60.5, 0.5, -60.5);
      noStroke();
    }

  } else if (style === 'tote') {
    // Cropped jacket
    fill(mainCol);
    rect(-8, -50, 16, 20, 3);
    // High-waisted trousers top
    fill(cDark);
    rect(-7.5, -30, 15, 7);

    // Shoulder tote bag
    stroke(accentCol);
    strokeWeight(1.8);
    line(-3, -49, -6, -34);
    noStroke();
    fill(accentCol);
    rect(-12, -34, 12, 14, 1);

    // Head
    fill(cSkin);
    circle(0, -58, 9.5);
    fill(cDark);
    arc(0, -58, 11, 11, PI * 0.7, TWO_PI * 1.1);

  } else if (style === 'cap_jacket') {
    // Open overshirt / bomber jacket
    fill(mainCol);
    rect(-8.5, -51, 17, 27, 3);
    fill(accentCol);
    rect(-3, -51, 6, 27); // T-shirt underneath

    // Head & Baseball Cap
    fill(cSkin);
    circle(0, -59, 10);
    fill(mainCol);
    arc(0, -60, 11, 10, PI, TWO_PI);
    rect(0, -61.5, 9, 2.2, 1); // Forward cap brim
  }

  // Modern Handheld Props
  if (prop === 'phone') {
    // Glowing smartphone screen held out
    fill(cDark);
    rect(8, -41, 3, 6, 1);
    fill('#A8E6CF'); // Subtle screen glow
    rect(7.5, -40.5, 1.5, 4.5);
  } else if (prop === 'coffee') {
    // Iced coffee cup with straw
    fill('#FAF6EE');
    quad(8, -38, 13, -38, 12, -30, 9, -30);
    stroke('#E06D3B');
    strokeWeight(1.2);
    line(10.5, -38, 12, -42); // Straw
    noStroke();
  }
  pop();
}

function drawCar(x, y, bodyCol, glassCol, darkCol, s) {
  push();
  translate(x, y);
  scale(s);
  noStroke();

  fill(bodyCol);
  beginShape();
  vertex(0, -14);
  vertex(22, -16);
  vertex(48, -32);
  vertex(106, -32);
  vertex(136, -15);
  vertex(144, -12);
  vertex(142, 6);
  vertex(0, 6);
  vertex(-3, -4);
  endShape(CLOSE);

  fill(darkCol);
  quad(50, -29, 76, -29, 76, -16, 30, -16);
  quad(80, -29, 103, -29, 125, -16, 80, -16);

  fill(glassCol);
  rect(134, -10, 8, 3, 1);
  fill('#E06D3B');
  rect(-1, -10, 6, 3, 1);

  fill(darkCol);
  circle(30, 6, 24);
  circle(114, 6, 24);
  fill(glassCol);
  circle(30, 6, 12);
  circle(114, 6, 12);
  fill(darkCol);
  circle(30, 6, 5);
  circle(114, 6, 5);

  pop();
 }

 function drawTree(x, groundY, s) {
  push();
  translate(x, groundY);
  scale(s);
  noStroke();

  // Hard-edged tree shadow
  fill(25, 32, 43, 75);
  ellipse(5, 0, 65, 10);

  // Trunk
  fill('#79543B');
  rect(-5, -65, 10, 65);

  // Main leafy canopy
  fill('#526B48');
  circle(0, -83, 52);
  circle(-18, -70, 35);
  circle(17, -70, 38);
  circle(-12, -101, 34);
  circle(13, -100, 34);

  // Lighter leaf sections
  fill('#788957');
  circle(-10, -88, 22);
  circle(15, -76, 20);
  circle(5, -105, 18);

  // Dark leaf details
  fill('#3E563F');
  circle(-20, -91, 10);
  circle(20, -94, 12);

  pop();
 }

  function drawLamppost(x, groundY, s) {
  push();
  translate(x, groundY);
  scale(s);
  noStroke();

  // Ground shadow
  fill(25, 32, 43, 65);
  ellipse(5, 0, 38, 7);

  // Pole
  fill('#343638');
  rect(-3, -95, 6, 95);

  // Base
  fill('#50616C');
  rect(-7, -8, 14, 8);

  // Curved lamp arm
  stroke('#343638');
  strokeWeight(5);
  noFill();
  beginShape();
  vertex(0, -95);
  vertex(0, -108);
  vertex(12, -116);
  vertex(25, -116);
  endShape();

  noStroke();

  // Lamp housing
  fill('#343638');
  rect(18, -121, 18, 8, 3);

  // Warm light
  fill('#F5D58B');
  ellipse(27, -112, 15, 5);

  pop();
 }

 function drawPlanter(x, y, w) {
  push();
  translate(x, y);
  noStroke();
  // Shrubs inside planter
  fill('#3E563F');
  for (let bx = 15; bx < w - 10; bx += 24) {
    circle(bx, -18, 32);
  }
  fill('#69734C');
  for (let bx = 25; bx < w - 15; bx += 28) {
    circle(bx, -22, 24);
  }
  // Small flowers
  fill('#E06D3B');
  circle(30, -20, 5);
  circle(w - 35, -18, 5);
  fill('#F5D58B');
  circle(w / 2, -23, 5);

  // Wooden planter box
  fill('#79543B');
  rect(0, -14, w, 18, 2);
  fill('#5C3D28');
  rect(0, -14, w, 4);
  pop();
}

function drawBench(x, y) {
  push();
  translate(x, y);
  noStroke();
  fill('#26292C');
  rect(8, -12, 4, 12);
  rect(58, -12, 4, 12);
  fill('#79543B');
  rect(0, -24, 70, 8, 2); // Backrest
  rect(0, -14, 70, 5, 2); // Seat
  pop();
}

 function drawHotDogStand(x, groundY) {
  push();
  translate(x, groundY);
  noStroke();

  // Ground shadow
  fill(25, 32, 43, 80);
  ellipse(5, 0, 105, 10);

  // Cart body
  fill('#F1E4C8');
  rect(-42, -45, 84, 37, 4);

  // Red front panel
  fill('#A94438');
  rect(-42, -30, 84, 22);

  // Countertop
  fill('#343638');
  rect(-47, -49, 94, 7, 2);

  // Canopy top
  fill('#FAF6EE');
  rect(-48, -75, 96, 20, 3);

  // Red canopy stripes
  fill('#A94438');
  for (let i = 0; i < 6; i++) {
    rect(-45 + i * 16, -75, 8, 20);
  }

  // Canopy scallops
  fill('#FAF6EE');
  for (let i = 0; i < 6; i++) {
    arc(-40 + i * 16, -55, 16, 12, 0, PI);
  }

  // Cart supports
  fill('#343638');
  rect(-37, -55, 4, 10);
  rect(33, -55, 4, 10);

  // Wheels
  fill('#343638');
  circle(-30, -5, 13);
  circle(30, -5, 13);

  fill('#D4A544');
  circle(-30, -5, 5);
  circle(30, -5, 5);

  // Hot dogs on the counter
  fill('#D4A544');
  rect(-22, -57, 19, 5, 3);
  rect(5, -57, 19, 5, 3);

  // Sausage details
  fill('#A94438');
  rect(-18, -58, 12, 3, 2);
  rect(9, -58, 12, 3, 2);

  // Sign
  fill('#506885');
  rect(-27, -92, 54, 14, 2);

  fill('#FAF6EE');
  textAlign(CENTER, CENTER);
  textSize(9);
  textStyle(BOLD);
  text("HOT DOGS", 0, -85);

  pop();
  }

function drawFoundMarkers(){
  for(let d of differences){
    if(d.found){
      noFill();
      stroke('#A8E6CF');
      strokeWeight(4);
      circle(d.x * sceneW, d.y * sceneH, d.radius * sceneW * 2);
    }
  }
}

function drawLabels() {
  noStroke();
  fill('#FAF6EE');
  textAlign(CENTER);
  textSize(18);

  text('FIND THE DIFFERENCES', 640, 25);

  textSize(14);
  text('CLICK HERE', leftX + panelW / 2, 695);
  text('COMPARISON', rightX + panelW / 2, 695);
}

function drawProgress() {
  let found = differences.filter(d => d.found).length;

  fill('#FAF6EE');
  textSize(16);
  textAlign(CENTER);
  text(`Differences found: ${found}/3`, 640, 710);
}

// Only the left panel responds to clicks
function handleSpotDifferenceClick() {
  let drawnW = sceneW * sceneScale;
  let drawnH = sceneH * sceneScale;

  let imageX = leftX + 5 + sceneOffsetX;
  let imageY = panelY + 5 + sceneOffsetY;

  // Only accept clicks inside the left image
  if (
    mouseX < imageX ||
    mouseX > imageX + drawnW ||
    mouseY < imageY ||
    mouseY > imageY + drawnH
  ) {
    return;
  }

  let localX = (mouseX - imageX) / sceneScale;
  let localY = (mouseY - imageY) / sceneScale;

  for (let d of differences) {
    if (d.found) continue;

    let dx = localX / sceneW - d.x;
    let dy = localY / sceneH - d.y;

    if (sqrt(dx * dx + dy * dy) < d.radius) {
      d.found = true;

      // Check whether all three differences have been found
      let allFound = differences.every(d => d.found);

      if (allFound) {
        finishSpotDifference();
      }

      return;
    }
  }
}