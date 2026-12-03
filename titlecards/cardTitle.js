function drawcardTitle(){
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
 rect(0, 190, 290, 118);

 noFill();
 stroke(3.5);
 stroke('#D4A544');
 rect(140, 175, 220, 142);
 line(360, 245, 412, 245); 
 rect(412, 178, 368, 148);
 line(780, 250, 825, 250); 
 rect(825, 180, 460, 142); 

 rect(75, 388, 368, 175);
 line(443, 475, 522, 475); 
 rect(522, 388, 540, 175);

 noStroke();
 fill('#A94438');
 circle(1024, 221, 16);

 stroke('#76A8C3');
 strokeWeight(4);
 noFill();
 beginShape();
 vertex(605, 635);
 vertex(975, 635);
 vertex(975, 512);
 vertex(1215, 512);
 endShape();

 noStroke();
 fill('#76A8C3');
 circle(605, 635, 32);
 circle(1215, 512, 32);

 fill('#F1E4C8');
 textAlign(LEFT, TOP);
 textFont(uiFontBold);
 textSize(56);
 text("AGENT", 452, 232);
 text("CAMELOT", 408, 308);
 stroke('#F1E4C8'); 
 strokeWeight(3.5);
 line(372, 372, 835, 372);
}