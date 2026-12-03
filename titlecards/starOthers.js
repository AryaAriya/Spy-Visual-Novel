function drawstarOthers() {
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

  noStroke();
  fill('#69734C');
  rect(30, 146, 484, 74);  
  rect(-40, 252, 364, 74);    
  rect(30, 356, 484, 74);   
  rect(-40, 460, 344, 74);   

  fill('#F1E4C8');
  textSize(56);
  textStyle(NORMAL);
  textAlign(LEFT, CENTER);

  text("FRANK SOVKA", 60, 498);

  text("AND", 688, 98);
  text("S.C.Y.T.H.E", 688, 170);
  text("HENCHMEN", 688, 242);

  push();
  stroke('#A94438');
  noFill();
  strokeWeight(3.5);
  triangle(994, 301, 764, 592, 1224, 592);

  strokeWeight(3.5);
  triangle(994, 334, 800, 576, 1188, 576);

  strokeWeight(3.5);
  ellipse(994, 496, 150, 150);

  strokeWeight(3.5);
  ellipse(994, 496, 38, 38);

  noStroke();
  fill('#A94438');
  ellipse(994, 496, 8, 8);

  stroke('#A94438');
  strokeWeight(3.5);
  line(719, 496, 1269, 496);
  line(994, 281, 994, 624);

  strokeWeight(3.5);
  for (let x = -110; x <= 110; x += 22) {
    if (x !== 0) {
      let tickH = (abs(x) % 44 === 0) ? 10 : 6;
      line(994 + x, 496 - tickH, 994 + x, 496 + tickH);
    }
  }

  for (let y = -110; y <= 110; y += 22) {
    if (y !== 0) {
      let tickW = (abs(y) % 44 === 0) ? 10 : 6;
      line(994 - tickW, 496 + y, 994 + tickW, 496 + y);
    }
  }
  pop();
}