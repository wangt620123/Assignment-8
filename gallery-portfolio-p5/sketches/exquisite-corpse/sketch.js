let tilt = 0; // the head angle.
let dragging = false; //whether the head is being dragged.

function setup() {
  let canvas = createCanvas(400, 600);
canvas.parent("sketch-holder");
describe("A black line drawing of a figure with long legs and a stiff neck. Drag its head to tilt it.");
  angleMode(DEGREES); //degrees for rotation.
} 

function draw() { 
  background(255); // white background.
  stroke(0); // black lines.
  strokeWeight(4); 
  fill(255); 
  drawBody(200, 210); // Draw the neck, hands.
  drawLegs(200, 390); // Draw legs.
  drawHead(200, 210, tilt); // Drawhead.
} // End draw.

function drawBody(x, y) { // Position the body using two parameters.
  rect(x - 55, y, 110, 180, 20); // long neck and body.
  line(x - 55, y + 90, x - 85, y + 130); // left arm.
  line(x - 85, y + 130, x - 85, y + 115); // left hand.
  line(x + 55, y + 90, x + 85, y + 130); // right arm.
  line(x + 85, y + 130, x + 85, y + 115); //right hand.
} //
function drawLegs(x, y) { // two parameters.
  line(x - 20, y, x - 80, y + 70); // left upper leg.
  line(x - 80, y + 70, x - 40, y + 150); // left lower leg.
  ellipse(x - 55, y + 155, 55, 15); // left foot.
  line(x + 20, y, x + 80, y + 70); // right upper leg.
  line(x + 80, y + 70, x + 40, y + 150); // ight lower leg.
  ellipse(x + 55, y + 155, 55, 15); // right foot.
} 

function drawHead(x, y, angle) { 
  push(); 
  translate(x, y); // Move the origin to the neck connection.
  rotate(angle); // Tilt the head.
  rect(-70, -110, 140, 110); // rectangular face.
  triangle(-70, -110, -70, -150, -25, -110); //left spike.
  triangle(-25, -110, 0, -160, 25, -110); // middle spike.
  triangle(25, -110, 70, -150, 70, -110); //right spike.
  ellipse(-35, -75, 65, 35); //left eye.
  ellipse(35, -75, 65, 35); //right eye.
  line(-45, -30, 45, -30); // mouth.
  line(-20, -40, -20, -20); //tooth.
  line(20, -40, 20, -20); 
  pop(); //
} 

function mousePressed() { 
  dragging = dist(mouseX, mouseY, 200, 130) < 100; 
} 

function mouseDragged() { 
  if (dragging) { // Move only when the head was selected.
    tilt = constrain((mouseX - 200) / 3, -30, 30); // Tilt left or right by up to 30 degrees.
  } 
} 
function mouseReleased() { 
  dragging = false; 
} 