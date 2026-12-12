let screen = "start"; //start screen.
let startTime = 0; // time of the first click.
let elapsedTime = 0; // time between the two clicks in milliseconds.
let elapsedSeconds = 0; 

function setup() { 
  let canvas = createCanvas(600, 600);
canvas.parent("sketch-holder");
describe("An interactive clock that measures the time between two clicks and compares it with your estimate.");
  textAlign(CENTER, CENTER); 
  textSize(30); 
} 

function draw() { // Keep updating the screen.
  background(300); 
  fill(0); 
	
  if (screen === "start") { // Check whether mouse has not clicked yet.
    text("Click to start", 300, 300); // Text at thecenter.
	  
  } else if (screen === "timing") { // Check if timer is running.
    text("Click again when you think", 300, 280); // first line
	
    text("time passes 10 sec", 300, 320); // second line 
	  
  } else if (screen === "result") { // if second click has happened.
	  
    text("You thought it was 10 seconds.", 300, 280); // Show your result message.
    text("It was actually " + elapsedSeconds.toFixed(2) + " seconds.", 300, 320); // Show the used time with two decimal places
  }
} 

function mousePressed() { // when the user clicks.
	
  if (screen === "start") { // Start timing only from the start screen.
    startTime = millis(); // Current time in milliseconds when start.
    screen = "timing"; // Switch to the timing.
	  
  } else if (screen === "timing") { // Stop timing at 2nd click
    elapsedTime = millis() - startTime; // current time-start time= used time.
    elapsedSeconds = elapsedTime / 1000; // Convert milliseconds to seconds.
    screen = "result"; // Switch to the result screen.
  } 
} 