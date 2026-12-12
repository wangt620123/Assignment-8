//bedroom: wake up --- do homework---dress up---go;
//snack: if no breakfast, hungry before class, at the last section of the 2nd scene
//timer to record time before the 3rd scene(class);

//this game is called ”A Procrastinator’s Morning“

//this is Taotao ^_^

let scene, player, clockMs, lastTick, dice, statuses;
let bedStep, lightOn, bottleDone, deskRolled, homeworkOpen, questionIndex;
let shoes, jacket, snack, dogSnack, dogShield, dogDone, dogBar;
let roadMs, animalSafeUntil, eating, tripMessage;
let shoesMatched, jacketTorn, endingReason, retryScene;

const floorY = 328;
const questions = [
  {
  prompt: "When did the first World War start?",
  choices: ["Yesterday", "1914", "What is that?"],
  correct: 1
},
  {
  prompt: "What did young Sigmund Freud really want to know?",
  choices: [
    "How do eels reproduce?",
    "What does Freud want to know?",
    "What's for dinner?"
  ],
  correct: 0
},
 {
  prompt: "You put off this assignment for three days. Where did those days go?",
  choices: ["Under the bed", "Into tomorrow", "I was just about to start"],
  correct: [0, 1, 2]
}];
	
const shoesX = [170, 211];
const jacketsX = [290, 331];
const roadClutter = [
  { x: 120, y: 288, w: 24, h: 20, label: "Trash" },
  { x: 201, y: 178, w: 34, h: 19, label: "Puddle" },
  { x: 230, y: 220, w: 25, h: 22, label: "Trash" },
  { x: 266, y: 327, w: 38, h: 22, label: "Puddle" },
  { x: 350, y: 198, w: 24, h: 21, label: "Trash" },
  { x: 365, y: 305, w: 38, h: 20, label: "Puddle" },
  { x: 443, y: 343, w: 23, h: 20, label: "Trash" }
];

function setup() {
  let canvas = createCanvas(600, 400);
canvas.parent("sketch-holder");
describe("A game about getting to school on time. Use the arrow keys to move the character and click highlighted objects to complete morning tasks.");
  resetGame();
}

function resetGame() {
  scene = "bedroom";
  player = new Player(55, floorY - 12);
  clockMs = 0;
  lastTick = millis();
  dice = null;
  statuses = [];
  bedStep = 0;
  lightOn = false;
  bottleDone = false;
  deskRolled = false;
  homeworkOpen = false;
  questionIndex = 0;
  shoes = -1;
  jacket = -1;
  snack = false;
  dogSnack = false;
  dogShield = false;
  dogDone = false;
  dogBar = null;
  tripMessage = "";
  roadMs = 0;
  animalSafeUntil = 0;
  eating = false;
  shoesMatched = null;
  jacketTorn = null;
  endingReason = "";
  retryScene = "";
}

function draw() {
  const now = millis();
  const elapsed = now - lastTick;
  lastTick = now;

  // Pause the clock for dice and ending screens.
  if (!dice && scene !== "school" && scene !== "failure") {
    clockMs += elapsed;
    if (scene === "road") roadMs += elapsed;
  }

  statuses = statuses.filter(s => s.until > clockMs);

  switch (scene) {
    case "bedroom":
      drawBedroom();
      break;
    case "stairsDown":
      drawStairsDown();
      break;
    case "livingRoom":
      drawLivingRoom();
      break;
    case "roadIntro":
      background("#E5DED2");
      writeText(tripMessage, 300, 170, 32, CENTER);
      button("Go outside", 220, 242, 160, 40, "#78D7D8");
      break;
    case "road":
      drawRoad();
      break;
    case "failure":
      background("#E8D8D4");
      writeText("Something went wrong", 300, 144, 26, CENTER, "#8B3E2F");
      endingReason.split("\n").forEach((line, i) => {
        writeText(line, 300, 193 + i * 23, 17, CENTER);
      });
      button("Try again", 220, 275, 160, 40, "#F0B66C");
      break;
    case "school":
      drawSchool();
      break;
  }

  drawHUD();
  if (dice) drawDice();
}

class Player {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.r = 12;
  }

  move(speed, rightEdge, topView = false) {
    if (dice || statuses.some(s => s.blocks)) return;
    if (keyIsDown(LEFT_ARROW)) this.x -= speed;
    if (keyIsDown(RIGHT_ARROW)) this.x += speed;
    this.x = constrain(this.x, 15, rightEdge);
    if (topView) {
      if (keyIsDown(UP_ARROW)) this.y -= speed;
      if (keyIsDown(DOWN_ARROW)) this.y += speed;
      this.y = constrain(this.y, 167, 375);
    }
  }

  show() {
    stroke("#192C3C");
    strokeWeight(2);
    fill("#5FE4F4");
    circle(this.x, this.y, this.r * 2);
    strokeWeight(1);
  }
}

// 6:00 a.m. plus one game minute for every real second.
function gameMinutes() {
  return 360 + floor(clockMs / 1000);
}

function clockText() {
  const total = gameMinutes();
  const hour = floor(total / 60) % 12 || 12;
  const minute = String(total % 60).padStart(2, "0");
  return hour + ":" + minute + (total % 1440 < 720 ? " a.m." : " p.m.");
}

function drawHUD() {
  const names = {
    bedroom: "1. Bedroom",
    stairsDown: "1. Bedroom",
    livingRoom: "2. Living Room",
    roadIntro: "3. Road",
    road: "3. Road",
    school: "4. School",
    failure: "Ending"
  };
  writeText(names[scene], 582, 19, 15, RIGHT);
  writeText(clockText(), 582, 43, 25, RIGHT, "#8B3E2F");

  // Transition and ending screens only need the scene name and time.
  if (["stairsDown", "roadIntro", "school", "failure"].includes(scene)) return;

  const lines = [];
  if (dice) lines.push("Dice roll · clock paused");
  if (bedStep < 2) {
    lines.push("Light: not tested yet");
  } else if (lightOn) {
    lines.push("Light on · outfits: 4 picks each");
    lines.push("You can see what you're putting on.");
  } else {
    lines.push("Light off · outfits: 3 picks each");
    lines.push("It's easier to grab the wrong clothes.");
  }
  lines.push(snack ? "Snack packed" : "No snack packed");
  if (shoesMatched === true) lines.push("Shoes: matching pair");
  if (shoesMatched === false) lines.push("Shoes: one of each. Nice look.");
  if (jacketTorn === true) lines.push("Jacket: has a hole");
  if (jacketTorn === false) lines.push("Jacket: no holes");
  if (!dogSnack) lines.push("Dog treat: none");
  else if (dogShield) lines.push("Dog treat: packed");
  else lines.push("Dog treat: still edible · no animal save");

  for (let s of statuses) {
    const remaining = ceil((s.until - clockMs) / 1000);
    lines.push(s.text + (s.blocks ? " (" + remaining + "s)" : ""));
  }

  drawRect(360, 61, 224, 12 + lines.length * 13, "#FFF8EE");
  for (let i = 0; i < lines.length; i++) {
    writeText(lines[i], 368, 72 + i * 13, 10);
  }
}

function taskPanel(title, line1, line2, controls) {
  drawRect(15, 15, 332, 128, "#F6F0E7", 7);
  writeText(title, 25, 32, 19);
  writeText(line1, 25, 64, 15);
  writeText(line2, 25, 96, 15);
  writeText(controls, 25, 126, 13, LEFT, "#9A4037");
}

function drawBedroom() {
  background(lightOn ? "#E6DBD1" : "#777180");
  drawRect(0, floorY, 600, 72, "#605967");
  drawRect(39, 179, 90, 66, "#929DAA"); // Window.
  stroke("#626977");
  line(84, 179, 84, 245);
  line(39, 212, 129, 212);

  drawRect(25, 293, 75, 35, "#B68EDF", 7); // Bed.
  drawRect(31, 297, 24, 12, "#EFE4F8", 5); // Pillow.
  drawRect(111, 285, 32, 43, "#998675"); // Nightstand.
  drawRect(123, 267, 5, 18, "#675A50");
  drawRect(115, 252, 22, 16, "#FFD454", 3); // Lamp.
  drawRect(253, 278, 68, 50, "#4DCCCF", 4); // Desk.
  drawRect(270, 286, 32, 21, "#F7FBF5", 2); // Homework paper.
  drawRect(382, 232, 63, 96, "#91817E", 4); // Closed wardrobe.
  stroke("#6D5F5D");
  line(413, 232, 413, 328);
  drawRect(530, 242, 43, 86, "#74CB84", 4); // Exit door.
  drawDot(562, 286, 6, "#3C5646");

  if (!bottleDone) {
    drawRect(185, 307, 12, 21, "#FA8463", 4);
    drawRect(188, 303, 6, 5, "#FEE47D", 1);
  }

  if (bedStep === 2 && !homeworkOpen) {
    const limit = !bottleDone ? 180 : questionIndex < questions.length ? 250 : 585;
    player.move(3, limit);
    if (player.x >= 180 && !bottleDone && !dice) bottleRoll();
  }

  player.show();

  if (!lightOn) {
    const ctx = drawingContext;
    const shadow = ctx.createRadialGradient(player.x, player.y, 10, player.x, player.y, 80);
    shadow.addColorStop(0, "rgba(13,12,22,0)");
    shadow.addColorStop(1, "rgba(13,12,22,0.55)");
    ctx.save();
    ctx.fillStyle = shadow;
    ctx.fillRect(0, 0, width, height);
    ctx.restore();
  }

  taskPanel(
    "Wake up",
    (bottleDone ? "✓ " : "") + "Pick up the bottle",
    (questionIndex === questions.length ? "✓ " : "") + "Finish homework and leave",
    "← / → to walk · Click highlighted objects"
  );

  if (bedStep === 0) bubble("Click the bed to get up.", 20, 247, 145);
  else if (bedStep === 1) bubble("Click the lamp to try the light.", 108, 204, 175);
  else if (nearX(413, 35)) {
    bubble("You know you've never put clean clothes in there.", 352, 174, 218);
  } else if (nearX(551, 38) && !lightOn) {
    bubble("The light broke ages ago. You still haven't fixed it.", 364, 173, 218);
  } else if (nearX(270, 43) && questionIndex < questions.length) {
    bubble("Click the desk to finish your homework.", 233, 224, 207);
  }

  if (homeworkOpen) drawHomework();
}

function bottleRoll() {
  openDice("Pick two numbers to avoid tripping.", 4, 2, (roll, picks) => {
    bottleDone = true;
    if (picks.includes(roll)) status("Bottle picked up", 1800);
    else status("You tripped over the bottle", 3000, true);
  });
}

function drawHomework() {
  const q = questions[questionIndex];

  drawRect(123, 169, 354, 177, "#FFF8EC");
  writeText("Homework " + (questionIndex + 1) + " / " + questions.length,
    300, 192, 15, CENTER);

  // Give the question a text box so it wrap.
  noStroke();
  fill("#302A30");
  textAlign(CENTER, CENTER);
  textSize(16);
  text(q.prompt, 143, 204, 314, 52);

  for (let i = 0; i < q.choices.length; i++) {
    const x = 152 + i * 101;
    drawRect(x, 264, 94, 43, "#C6E8E7");

    // Keep each answer inside its ownbutton
    noStroke();
    fill("#302A30");
    textSize(11);
    textLeading(12);
    text(String(q.choices[i]), x + 5, 267, 84, 37);
  }

  textLeading(18);
}

function drawStairsDown() {
  background("#DED5CA");
  writeText(tripMessage, 300, 115, 28, CENTER, "#8B3E2F");
  for (let i = 0; i < 5; i++) {
    drawRect(120 + i * 70, 195 + i * 22, 70, 160 - i * 22, "#9F8C83");
  }
  writeText("You head downstairs and find your phone.", 300, 160, 17, CENTER);
  button("Continue downstairs", 208, 316, 184, 35, "#78D7D8");
}

function drawLivingRoom() {
  background("#E3D8CF");
  drawRect(0, floorY, 600, 72, "#817379");
  drawRect(29, 284, 94, 44, "#A28C7A"); // Table.
  drawRect(40, 254, 15, 30, "#969CAF", 5); // Vase.
  drawDot(70, 279, 19, "#E2D9CE"); // Plate.
  drawRect(81, 263, 29, 20, snack ? "#AA9D8F" : "#FFAD4E", 4);
  drawRect(240, 234, 105, 37, "#A99DAC", 8); // Sofa.
  drawRect(357, 215, 6, 112, "#92847E"); // Floor lamp.
  drawRect(344, 199, 33, 20, "#B7A88E", 3);

  for (let i = 0; i < 2; i++) {
    drawShoe(shoesX[i], 312, i === 0 ? "#ED6B85" : "#58B9ED", shoes === i);
    drawJacket(jacketsX[i], 296, i === 0 ? "#A988F1" : "#EB8D53", jacket === i);
  }
  writeText("Choose your shoes", 190, 278, 13, CENTER);
  writeText("Choose a jacket", 324, 278, 13, CENTER);

  // Dog: body, head, ear and eye.
  drawRect(419, 298, 40, 25, "#E9A145", 10);
  drawDot(457, 298, 25, "#F6BC62");
  drawDot(450, 293, 11, "#975732");
  drawDot(462, 296, 4, "#33271F");

  drawRect(531, 242, 44, 86, "#74CB84", 4);
  drawDot(563, 286, 6, "#3C5646");

  if (dogBar === null) player.move(3, 585);
  player.show();

  taskPanel(
    "Living room · Phone flashlight on",
    (shoes !== -1 && jacket !== -1 ? "✓ " : "") + "Choose shoes and a jacket",
    (dogDone ? "✓ " : "") + "Pet the dog, then leave",
    "← / → to walk · Click highlighted objects"
  );

  if (nearX(94, 46)) {
    bubble(snack ? "Snack packed." : "Want to bring a snack?", 23, 207, 166);
  } else if (nearX(191, 43) && shoes === -1) {
    bubble("Click to choose a pair of shoes.", 131, 220, 187);
  } else if (nearX(322, 45)) {
    bubble("It's a little cold out. Good thing you found the jacket your friend left here. They never came back for it.", 241, 171, 315);
  } else if (nearX(442, 39) && !dogDone) {
    bubble("Click the dog to pet it.", 374, 211, 162);
  } else if (nearX(552, 38)) {
    const ready = shoes !== -1 && jacket !== -1 && dogDone;
    bubble(ready ? "Click the door to leave." : "Get dressed and pet the dog first.", 374, 184, 206);
  }
  if (dogBar !== null) drawDogBar();
}

function drawShoe(x, y, color, chosen) {
  drawRect(x - 14, y - 9, 22, 16, color, 4);
  drawRect(x - 14, y + 1, 33, 8, color, 4);
  if (chosen) writeText("✓", x + 2, y - 15, 13, CENTER);
}

function drawJacket(x, y, color, chosen) {
  drawRect(x - 5, y + 3, 35, 17, color, 4);
  drawRect(x, y, 25, 29, color, 4);
  stroke("#625064");
  line(x + 12, y + 5, x + 12, y + 25);
  if (chosen) writeText("✓", x + 12, y - 10, 13, CENTER);
}

function dogMarker() {
  const t = ((clockMs - dogBar) % 1800) / 900;
  return 164 + (1 - abs(1 - t)) * 272;
}

function drawDogBar() {
  drawRect(111, 156, 378, 106, "#FFF8EA", 8);
  writeText("Press SPACE in the green zone.", 300, 177, 16, CENTER);
  writeText("Perfect timing (yellow): the dog gives you a gift.", 300, 200, 12, CENTER);
  drawRect(164, 224, 272, 14, "#A59CA4", 4);
  drawRect(320, 224, 38, 14, "#74CA86");
  drawRect(334, 224, 10, 14, "#FFD34C");
  drawRect(dogMarker() - 2, 219, 4, 24, "#2B2933");
}

function resetRoad() {
  player.x = 42;
  player.y = 270;
  roadMs = 0;
  animalSafeUntil = 0;
  eating = false;
}

function drawRoad() {
  background("#DDE6DA");
  drawRect(95, 154, 390, 246, "#535E66");
  for (let x = 110; x < 470; x += 49) {
    drawRect(x, 264, 27, 3, "#B8B6A8");
  }

  // The road is seen from above. Cars move across the player's path.
  const cars = [
    { x: 168, y: 153 + (roadMs * 0.115) % 252, color: "#EE607A" },
    { x: 318, y: 399 - (roadMs * 0.145 + 74) % 252, color: "#59C9EE" }
  ];
  const animal = {
    x: 413 + sin(roadMs / 490) * 23,
    y: 156 + (roadMs * 0.23 + 47) % 242
  };

  for (let c of cars) {
    drawRect(c.x - 14, c.y - 22, 28, 44, c.color, 6);
    drawRect(c.x - 9, c.y - 11, 18, 16, "#CFEAF4", 3);
  }
  for (let item of roadClutter) {
    drawRect(item.x, item.y, item.w, item.h,
      item.label === "Trash" ? "#9CA66A" : "#74A0B4", 6);
  }

  drawDot(animal.x, animal.y, 19, "#F2AE49");
  drawDot(animal.x - 4, animal.y - 8, 7, "#C88236");
  drawDot(animal.x + 4, animal.y - 8, 7, "#C88236");

  // Stairs and school entrance on the right.
  for (let i = 0; i < 4; i++) {
    drawRect(485 + i * 15, 236, 15, 68, 178 + i * 13);
  }
  drawRect(551, 244, 35, 51, "#74CB84", 4);
  writeText("School", 568, 319, 12, CENTER);

  if (!dice) updateRoad(cars, animal);
  player.show();

  taskPanel(
    "On the way to school",
    "Avoid cars and animals",
    eating ? "You are eating your snack" : "Take the stairs to school",
    "Arrow keys to move · Click the school door"
  );
  if (eating && player.x >= 485) {
    bubble("You are eating your snack.", 395, 172, 188);
  }
}

function updateRoad(cars, animal) {
  const oldX = player.x;
  player.move(eating && player.x >= 485 ? 1 : 3, 585, true);

  // Enter the stairs only through the stair opening.
  if (player.x >= 485 && (player.y < 236 || player.y > 304)) {
    if (oldX < 485) player.x = 484;
    else player.y = constrain(player.y, 236, 304);
  }

  for (let c of cars) {
    if (touchRect(c.x - 14, c.y - 22, 28, 44)) {
      roadFail("You got hit by a car.");
      return;
    }
  }
  for (let item of roadClutter) {
    if (touchRect(item.x, item.y, item.w, item.h)) {
      roadFail(item.label === "Puddle"
        ? "You slipped in the puddle." : "You tripped over the trash.");
      return;
    }
  }

  if (roadMs >= animalSafeUntil && dist(player.x, player.y, animal.x, animal.y) < 22) {
    if (dogShield) {
      dogShield = false;
      animalSafeUntil = roadMs + 1200;
      status("The dog treat distracted the animal", 2700);
    } else {
      openDice("Animal in the way! Pick two numbers.", 6, 2, (roll, picks) => {
        if (picks.includes(roll)) {
          animalSafeUntil = roadMs + 1200;
          status("You dodged the animal", 1800);
        } else {
          roadFail("You got hit by the animal.");
        }
      });
    }
    return;
  }

  if (player.x >= 485 && !eating) {
    const foodCount = Number(snack) + Number(dogSnack);
    if (foodCount === 0) {
      roadFail("You're too hungry. You want to go home.");
      return;
    }
    openDice("Snack break: pick " + (foodCount === 2 ? "four" : "two") + " numbers.",
      6, foodCount === 2 ? 4 : 2, (roll, picks) => {
        if (picks.includes(roll)) {
          eating = true;
          status("Eating on the stairs", 6000);
        } else {
          failScene("You are still too hungry to climb the stairs.", "stairs");
        }
      });
  }
}

function roadFail(message) {
  failScene(message, "road");
}

function failScene(message, retry) {
  endingReason = message;
  retryScene = retry; // Remember where Try again should take the player.
  scene = "failure";
}

function touchRect(x, y, w, h) {
  const cx = constrain(player.x, x, x + w);
  const cy = constrain(player.y, y, y + h);
  return dist(player.x, player.y, cx, cy) < player.r;
}

function drawSchool() {
  background("#E8E1D5");
  writeText("You finally made it to class.", 300, 160, 25, CENTER);

  if (gameMinutes() > 460) {
    writeText("You're late, but at least you made it.", 300, 211, 17, CENTER);
  } else {
    writeText("Somehow, you made it but not on time.", 300, 198, 17, CENTER);
    writeText("Maybe you can sleep until ten minutes before class.", 300, 225, 15, CENTER);
    writeText("You decide to try it next time.", 300, 249, 15, CENTER);
  }
  button("Play Again", 230, 298, 140, 39, "#79D0A1");
}

function openDice(prompt, sides, count, onRoll) {
  dice = { prompt, sides, count, picks: [], onRoll };
}

function drawDice() {
  drawRect(91, 159, 418, 198, "#FFF6E8", 10);
  writeText("D" + dice.sides + " · " + dice.prompt, 300, 185, 15, CENTER);

  if (dice.count > 0) {
    writeText("Choose " + dice.count + " · " + dice.picks.length + " selected",
      300, 216, 14, CENTER);
    for (let n = 1; n <= dice.sides; n++) {
      button(n, 137 + (n - 1) * 55, 239, 45, 38,
        dice.picks.includes(n) ? "#FFD05D" : "#DED3CB");
    }
  } else {
    writeText("Click Roll to see what happens.", 300, 232, 14, CENTER);
  }
  button("Roll", 239, 294, 122, 42,
    dice.picks.length === dice.count ? "#76D7D7" : "#C1B9B3");
}

function diceClick() {
  if (dice.count > 0) {
    for (let n = 1; n <= dice.sides; n++) {
      if (hitRect(137 + (n - 1) * 55, 239, 45, 38)) {
        const index = dice.picks.indexOf(n);
        if (index !== -1) dice.picks.splice(index, 1);
        else if (dice.picks.length < dice.count) dice.picks.push(n);
        return;
      }
    }
  }

  if (hitRect(239, 294, 122, 42) && dice.picks.length === dice.count) {
    const round = dice;
    const roll = floor(random(1, round.sides + 1));
    dice = null;
    lastTick = millis();
    status("D" + round.sides + " rolled " + roll, 2400);
    round.onRoll(roll, round.picks);
  }
}

function mousePressed() {
  if (dice) {
    diceClick();
    return;
  }
  switch (scene) {
    case "bedroom":
      bedroomClick();
      break;
    case "stairsDown":
      if (hitRect(208, 316, 184, 35)) {
        scene = "livingRoom";
        player.x = 42;
        player.y = floorY - player.r;
        status("Phone flashlight on", 2200);
      }
      break;
    case "livingRoom":
      livingClick();
      break;
    case "roadIntro":
      if (hitRect(220, 242, 160, 40)) {
        resetRoad();
        scene = "road";
      }
      break;
   case "failure":
  if (hitRect(220, 275, 160, 40)) {
    // Retry this section without restarting the morning.
    statuses = statuses.filter(s => s.until === Infinity);

    if (retryScene === "livingRoom") {
      dogBar = null;
      dogDone = false;
      player.x = 407;
      scene = "livingRoom";
    } else if (retryScene === "stairs") {
      player.x = 484;
      player.y = 270;
      eating = false;
      scene = "road";
    } else {
      resetRoad();
      scene = "road";
    }

    lastTick = millis();
  }
  break;
    case "road":
      if (eating && player.x >= 535 && hitRect(551, 244, 35, 51)) {
        scene = "school";
        statuses = [];
      }
      break;
    case "school":
      if (hitRect(230, 298, 140, 39)) resetGame();
      break;
  }
}

function bedroomClick() {
  if (statuses.some(s => s.blocks)) return;

  if (homeworkOpen) {
    for (let i = 0; i < 3; i++) {
      if (!hitRect(152 + i * 101, 264, 94, 43)) continue;
           const correct = questions[questionIndex].correct;
      if (Array.isArray(correct) ? correct.includes(i) : i === correct) {
        questionIndex++;
        if (questionIndex === questions.length) {
          homeworkOpen = false;
          status("Homework finished", 2200);
        }
      } else {
        status("Try another answer", 1600);
      }
      return;
    }
    return;
  }

  if (bedStep === 0 && hitRect(25, 293, 75, 35)) {
    openDice("Time to get out of bed.", 4, 0, roll => {
      bedStep = 1;
      if (roll > 2) status("You went back to sleep", 5000, true);
      else status("You got up right away", 1800);
    });
    return;
  }

  if (bedStep === 1 && hitRect(115, 252, 22, 34)) {
    openDice("Try turning on the light.", 4, 0, roll => {
      lightOn = roll > 2;
      bedStep = 2;
      status(lightOn ? "The light came on" : "The light won't turn on", 2500);
    });
    return;
  }

  if (bedStep !== 2) return;

  if (!bottleDone && nearX(191, 26) && hitRect(180, 299, 24, 29)) {
    bottleRoll();
    return;
  }

  if (bottleDone && questionIndex < questions.length &&
      nearX(275, 43) && hitRect(253, 278, 68, 50)) {
    if (deskRolled) {
      homeworkOpen = true;
    } else {
      openDice("Can you stay awake at the desk?", 6, 0, roll => {
        deskRolled = true;
        if (roll < 3) status("You fell asleep at the desk", 3000, true);
        else homeworkOpen = true;
      });
    }
    return;
  }

  if (questionIndex === questions.length && nearX(551, 38) &&
      hitRect(530, 242, 43, 86)) {
    tripMessage = gameMinutes() >= 390 ? "Almost late" : "Still a lot of time";
    scene = "stairsDown";
  }
}

function livingClick() {
  if (dogBar !== null || statuses.some(s => s.blocks)) return;
  if (nearX(95, 48) && hitRect(81, 263, 29, 20)) {
    snack = true;
    status("You packed a snack", 2000);
    return;
  }

  for (let i = 0; i < 2; i++) {
    if (shoes === -1 && nearX(shoesX[i], 37) &&
        hitRect(shoesX[i] - 14, 303, 33, 18)) {
      outfitRoll("shoes", i);
      return;
    }
    if (jacket === -1 && nearX(jacketsX[i] + 12, 38) &&
        hitRect(jacketsX[i] - 5, 296, 35, 29)) {
      outfitRoll("jacket", i);
      return;
    }
  }

  if (!dogDone && nearX(442, 39) && hitRect(419, 284, 52, 42)) {
    dogBar = clockMs;
    return;
  }

  if (shoes !== -1 && jacket !== -1 && dogDone &&
      nearX(552, 38) && hitRect(531, 242, 44, 86)) {
    tripMessage = gameMinutes() >= 390 ? "Almost late" : "Still a lot of time";
    scene = "roadIntro";
  }
}

function outfitRoll(kind, index) {
  const count = lightOn ? 4 : 3;
  openDice("Pick " + count + " numbers for your " + kind + ".", 6, count,
    (roll, picks) => {
      const matched = picks.includes(roll);
      if (kind === "shoes") {
        shoes = index;
        shoesMatched = matched;
      } else {
        jacket = index;
        jacketTorn = !matched;
      }
    });
}

function keyPressed() {
  if (key === " " && scene === "livingRoom" && dogBar !== null && !dice) {
    const marker = dogMarker();
    dogBar = null;
    if (marker < 320 || marker > 358) {
      failScene("The dog barked.\nA neighbor knocked on the door to complain.", "livingRoom");
      // Stay in the living room so the player can try the dog again.
    } else {
      dogDone = true;
      if (marker >= 334 && marker <= 344) {
        dogSnack = true;
        dogShield = true;
        status("Perfect! The dog saved you a treat.", 2900);
      } else {
        status("The dog lets you pet it", 2200);
      }
    }
  }
  if (key === " " || [LEFT_ARROW, RIGHT_ARROW, UP_ARROW, DOWN_ARROW].includes(keyCode)) {
    return false;
  }
}

function status(text, duration, blocks = false) {
  statuses.push({ text, until: clockMs + duration, blocks });
}

function nearX(x, range) {
  return abs(player.x - x) <= range;
}

function hitRect(x, y, w, h) {
  return mouseX >= x && mouseX <= x + w && mouseY >= y && mouseY <= y + h;
}

function drawRect(x, y, w, h, shade, radius = 0) {
  stroke("#5D5560");
  fill(shade);
  rect(x, y, w, h);
}

function drawDot(x, y, size, shade) {
  noStroke();
  fill(shade);
  rect(x - size / 2, y - size / 2, size, size);
}

function button(words, x, y, w, h, shade) {
  drawRect(x, y, w, h, shade, 6);
  writeText(words, x + w / 2, y + h / 2, 15, CENTER);
}

function bubble(words, x, y, w) {
  drawRect(x, y, w, 47, "#FFF3E6", 6);
  noStroke();
  fill("#302A30");
  textAlign(LEFT, CENTER);
  textSize(12);
  text(words, x + 8, y + 3, w - 16, 41);
}

function writeText(words, x, y, size, align = LEFT, ink = "#302A30") {
  noStroke();
  fill(ink);
  textSize(size);
  textAlign(align, CENTER);
  text(words, x, y);
}