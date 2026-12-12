let eyeChange = 1;   // Eye angle multiplier.
let mouthChange = 1; // Mouth opening multiplier.

function setup() {
  let canvas = createCanvas(400, 400);
  canvas.parent("sketch-holder");
  describe("A round pink face turns red and angry as you move the mouse right. Moving down opens its mouth farther. Clicking the canvas changes the eye tilt and mouth opening.");
}

function draw() {
  background(250);

  let anger = constrain(mouseX / 400, 0, 1);
  let mouthControl = constrain(mouseY / 400, 0, 1);

  let faceSize = 310 + anger * 70;
  let eyeTilt = anger * 14 * eyeChange;
  let mouthWidth = 65 + anger * 80;
  let mouthHeight = anger * (75 + mouthControl * 30) * mouthChange;

  stroke(180);
  strokeWeight(2);
  fill(255 - anger * 74, 243 - anger * 165, 247 - anger * 192);
  circle(200, 200, faceSize);

  stroke(0);
  strokeWeight(6);
  line(78, 175 - eyeTilt, 170, 175 + eyeTilt);
  line(230, 175 + eyeTilt, 322, 175 - eyeTilt);

  if (anger < 0.08) {
    noFill();
    stroke(0);
    strokeWeight(4);
    bezier(160, 276, 185, 262, 235, 258, 254, 282);
  } else {
    noStroke();
    fill(30, 15, 12);
    ellipse(200, 270, mouthWidth, mouthHeight);

    fill(146, 48, 29);
    ellipse(200, 270 + mouthHeight / 3, mouthWidth * 0.55, mouthHeight * 0.25);
  }
}

function mousePressed() {
  // Only clicks on the artwork change the expression.
  if (mouseX < 0 || mouseX > width || mouseY < 0 || mouseY > height) return;
  eyeChange = random(0.85, 1.15);
  mouthChange = random(0.85, 1.15);
}
