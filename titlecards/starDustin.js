 function drawstarDustin(){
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

  stroke('#D4A544');
  strokeWeight(3.5);
  noFill();
  beginShape();
  vertex(10, 262);
  vertex(288, 262);
  vertex(288, 172);
  vertex(432, 172);
  vertex(432, 262);
  vertex(535, 262);
  vertex(535, 172);
  vertex(715, 172);
  vertex(715, 355);
  vertex(1038, 355);
  vertex(1038, 482);
  vertex(1268, 482);
  endShape();

  fill('#D4A544');
  noStroke();

  const thick = 30; 

  rect(105, 105, 1040, thick);
  rect(518, 105, 32, 52);
  rect(105, 105, thick, 118);
  rect(105, 305, thick, 275);   
  rect(105, 550, 1040, thick);  
  rect(1115, 105, thick, 350); 
  rect(562, 192, thick, 185);   
  rect(544, 330, 128, 36);      
  rect(752, 192, thick, 145);
  rect(955, 135, thick, 125);  
  rect(885, 250, 100, thick);   
  rect(544, 488, thick, 65);

  fill('#F1E4C8');
  noStroke();
  textFont(uiFontBold);
  textAlign(LEFT, BASELINE);

  textSize(34);
  textStyle(NORMAL);
  text("STARRING", 165, 355);

  textSize(56);
  textStyle(NORMAL);
  text("DUSTIN HOFFMANN", 165, 462);
}