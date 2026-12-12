function setup() {
 let canvas = createCanvas(400, 400);
canvas.parent("sketch-holder");
describe("A dim bedroom with candles, a bed, and a mirror reflecting the moonlit city outside.");
  noLoop();
}

function draw() {
  background(22, 20, 32);

  // wall
  noStroke();
  fill(40, 35, 50);
  rect(0, 0, 400, 285);

  //floor
  fill(38, 27, 32);
  rect(0, 285, 400, 115);

  // Floor
  stroke(57, 40, 43);


  // window on the left
  fill(15, 20, 58);
  rect(18, 25, 120, 245);

  // sky
  noStroke();

  // Moon
  fill(220, 225, 207);
  ellipse(52, 76, 35, 35);

  // Moonlight
  fill(220, 225, 207, 30);
  ellipse(52, 76, 58, 58);

  // buildings
  fill(12, 15, 27);
  rect(25, 165, 30, 100);
  rect(58, 190, 35, 75);
  rect(96, 145, 35, 120);

  // Building windows
  fill(180, 145, 120, 1111);
  rect(32, 180, 5, 7);
  rect(43, 200, 5, 7);
  rect(67, 211, 5, 7);
  rect(79, 225, 5, 7);
  rect(105, 160, 5, 7);
  rect(118, 185, 5, 7);


  // Moonlight 
  noStroke();
  fill(150, 170, 25, 35);
  quad(20, 110, 135, 145, 315, 400, 80, 400);


  // PAINTING
  stroke(72, 52, 61);
  fill(26, 25, 38);
  rect(196, 52, 80, 60);

  // Painting background
  noStroke();
  fill(61, 62, 82);
  rect(202, 58, 68, 48);

  // moon
  fill(196, 191, 166);
  ellipse(252, 70, 12, 12);

  // mountains
  fill(44, 45, 65);
  triangle(202, 96, 224, 72, 242, 96);
  triangle(220, 96, 250, 67, 270, 96);

  // Water
  fill(48, 62, 176);
  rect(202, 94, 68, 12);


  // BED

  // Rug
  noStroke();
  fill(65, 43, 58);
  ellipse(210, 353, 260, 70);

  // Bed frame
  fill(72, 48, 54);
  rect(115, 245, 190, 90, 8);

  // Headboard
  fill(55, 35, 43);
  rect(112, 208, 25, 128, 7);

  // Mattress
  noStroke();
  fill(155, 145, 150);
  quad(140, 240, 280, 240, 300, 280, 120, 280);

  // pillow
  fill(186, 176, 179);
  quad(137, 241, 183, 239, 187, 260, 134, 263);
  
  

  // Blanket
  noStroke();
  fill(76, 62, 82);
  quad(120, 280, 300, 280, 300, 327, 126, 327);

  push();

  // mirror
  translate(340, 208);
  rotate(-0.05);

  // Mirror frame
  stroke(82, 58, 65);
  strokeWeight(7);
  fill(15, 22, 40);
  rect(0, 0, 50, 142, 4);

  // Reflected night sky
  noStroke();
  fill(19, 28, 50);
  rect(5, 5, 40, 132);

  // Reflected moon
  fill(205, 210, 195);
  ellipse(34, 28, 17, 17);

  // Reflected buildings
  fill(10, 13, 25);
  rect(5, 79, 17, 58);
  rect(23, 63, 22, 74);

  // Reflected windows
  fill(174, 140, 82, 100);
  rect(10, 89, 4, 6);
  rect(29, 76, 4, 6);
  rect(37, 95, 4, 6);

  // Moonlight reflection
  fill(165, 183, 210, 25);
  quad(5, 22, 45, 40, 45, 105, 5, 80);

  pop();

  // 
  noStroke();
  fill(15, 12, 19, 110);
  ellipse(365, 357, 66, 14);

  stroke(68, 47, 54);
  strokeWeight(4);
  line(349, 347, 342, 369);
  line(383, 347, 390, 369);


  //  table

  fill(90, 43, 18);
  rect(305, 247, 38, 52);

  line(311, 299, 309, 337);
  line(337, 299, 340, 337);

  // Candle on table
  noStroke();
  fill(215, 194, 150);
  rect(318, 225, 11, 22);

  fill(255, 178, 74);
  ellipse(323, 220, 8, 14);

  fill(255, 174, 70, 35);
  ellipse(323, 222, 42, 42);

  // Candle on floor
  fill(210, 190, 145);
  rect(73, 316, 12, 30);

  fill(255, 175, 70);
  ellipse(79, 311, 8, 14);

  fill(255, 175, 70, 35);
  ellipse(79, 314, 44, 44);

  // Small candle near the window
  fill(210, 190, 145);
  rect(34, 286, 9, 22);

  fill(255, 175, 70);
  ellipse(38, 281, 7, 12);

  fill(255, 175, 70, 30);
  ellipse(38, 284, 35, 35);


  // Books
  noStroke();
  fill(75, 74, 95);
  rect(19, 355, 45, 8);

  fill(105, 65, 68);
  rect(23, 345, 40, 8);

  fill(115, 96, 70);
  rect(17, 335, 48, 8);

  // bottle
  fill(70, 85, 105);
  rect(93, 342, 13, 23, 3);
  rect(97, 336, 5, 8);

  // box
  fill(120, 92, 70);
  rect(278, 355, 20, 15);

  //object
  fill(70, 95, 85);
  triangle(300, 371, 311, 345, 322, 371);

  // round object
  fill(93, 77, 98);
  ellipse(332, 373, 17, 17);

  // candlelight
  fill(255, 166, 82, 10);
  rect(0, 0, 400, 400);
}