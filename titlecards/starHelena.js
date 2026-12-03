function drawstarHelena(){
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
  fill('#F1E4C8');
  textAlign(LEFT, TOP);
  textStyle(NORMAL);
  textSize(56);
  text('HELENA SOVKA', 120, 120);

  const topVertex = { x: 580, y: 185 };
  const centerNode = { x: 650, y: 390 };
  const lowerRightNode = { x: 845, y: 495 };
  const upperRightNode = { x: 1035, y: 325 };
  const bottomLeftNode = { x: 155, y: 645 };

  const frameTopLeft = { x: 35, y: 260 };
  const frameTopRight = { x: 295, y: 205 };
  const frameBottomLeft = { x: 100, y: 435 };
  const frameBottomRight = { x: 355, y: 380 };

  stroke('#76A8C3');
  strokeWeight(4);
  noFill();

  line(frameBottomRight.x, frameBottomRight.y, centerNode.x, centerNode.y);
  line(frameBottomLeft.x, frameBottomLeft.y, centerNode.x, centerNode.y);

  line(centerNode.x, centerNode.y, bottomLeftNode.x, bottomLeftNode.y);
  line(centerNode.x, centerNode.y, 380, 665); 
  line(centerNode.x, centerNode.y, topVertex.x, topVertex.y);
  line(centerNode.x, centerNode.y, lowerRightNode.x, lowerRightNode.y);

  line(topVertex.x, topVertex.y, lowerRightNode.x, lowerRightNode.y);
  line(topVertex.x, topVertex.y, upperRightNode.x, upperRightNode.y);

  line(lowerRightNode.x, lowerRightNode.y, upperRightNode.x, upperRightNode.y);
  line(lowerRightNode.x, lowerRightNode.y, 1000, 650); 
  line(upperRightNode.x, upperRightNode.y, 1225, 280); 
  line(1000, 650, 1225, 175); 
  push();
  stroke('#76A8C3');
  strokeWeight(8);
  fill('#343638');
  quad(
    frameTopLeft.x + 12, frameTopLeft.y + 4,
    frameTopRight.x + 12, frameTopRight.y + 4,
    frameBottomRight.x + 12, frameBottomRight.y + 4,
    frameBottomLeft.x + 12, frameBottomLeft.y + 4
  );

  strokeWeight(5);
  quad(
    frameTopLeft.x, frameTopLeft.y,
    frameTopRight.x, frameTopRight.y,
    frameBottomRight.x, frameBottomRight.y,
    frameBottomLeft.x, frameBottomLeft.y
  );
  pop();

  fill('#76A8C3');
  noStroke();
  const nodeDiameter = 32;
  circle(bottomLeftNode.x, bottomLeftNode.y, nodeDiameter);
  circle(centerNode.x, centerNode.y, nodeDiameter);
  circle(lowerRightNode.x, lowerRightNode.y, nodeDiameter);
  circle(upperRightNode.x, upperRightNode.y, nodeDiameter);
}