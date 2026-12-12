let days = ["Thursday", "Friday", "Saturday", "Sunday", "Monday", "Tuesday", "Wednesday"]; // Seven days.
let foods = [ // Food names for each day.
  ["Porridge", "Bread", "Noodles", "Beef", "Chicken", "Latte", "Cookies"], // Thursday.
  ["Noodles", "Milk tea", "Green beans", "Rice", "Beef", "Chips"], // Friday.
  ["Cake", "Fried snacks", "Wontons", "Buns", "Chicken"], // Saturday.
  ["Coffee", "Milk tea", "Noodles", "Fried chicken", "Fries", "Onion rings"], // Sunday.
  ["Noodles", "Beef", "Latte", "Cookies", "Chips", "Hawthorn", "Olives", "Cola"], // Monday
  ["Porridge", "Bread", "Wontons", "Milk tea", "Rice", "Chicken", "Green beans", "Youtiao", "Soy milk", "Oreos", "Plums"], // Tuesday,
  ["Beef noodles", "Coffee", "Cake", "Buns", "Chicken", "Cookies", "Lunch bun"] // Wednesday
]; 
let kcal = [ // Rough calorie estimates.
  [280, 70, 550, 90, 200, 280, 200], // Thursday.
  [550, 350, 180, 250, 200, 200], // Friday.
  [250, 200, 250, 300, 200], // Saturday.
  [150, 350, 550, 300, 200, 150], // Sunday.
  [500, 100, 250, 180, 150, 80, 40, 140], // Monday.
  [280, 120, 300, 350, 200, 200, 150, 220, 100, 160, 40], // Tuesday.
  [550, 200, 200, 300, 200, 150, 150] // Wednesday.
]; 

let meals = [ // 0 = morning, 1 = noon or afternoon, 2 = evening.
  [0, 0, 1, 1, 1, 1, 2], // Thursday.
  [1, 1, 2, 2, 2, 2], // Friday.
  [0, 0, 1, 2, 2], // Saturday; snack time is approximate.
  [0, 1, 2, 2, 2, 2], // Sunday.
  [1, 1, 1, 2, 2, 1, 1, 2], // Monday.
  [0, 0, 1, 1, 2, 2, 2, 0, 0, 1, 1], // Tuesday.
  [1, 1, 1, 2, 2, 2, 1] // Wednesday.
]; // End meal list.
let colors = ["#82B2D0", "#E6C779", "#E3A17E"]; // Blue, butter yellow
let times = ["AM", "Noon / PM", "Evening"]; // Time groups.
let day = 0; // Current day.
let spin = 0; // Current angle.

function setup() { 
 let canvas = createCanvas(600, 600);
canvas.parent("sketch-holder");
describe("A rotating donut chart shows what I ate each day. Slice size represents the share of estimated calories, and color shows the time of day. Click to switch days.");
  angleMode(DEGREES); 
  textAlign(CENTER, CENTER); 
} 

function draw() { 
  background("#FAF6EF"); 
  let total = 0; 
  for (let n of kcal[day]) { // Read today's calories.
    total += n; // Add each food.
  } 
  let d = dist(mouseX, mouseY, 300, 300); // dis fromdonut center
  if (d < 90 || d > 190) { 
    spin += 0.15; // Turn slowly
  } 
	
  noFill(); //the hole
  stroke("#C88D59"); 
  strokeWeight(100); 
  circle(300, 300, 280); // Draw the bread.
  strokeCap(SQUARE); //the frosting sections.
  let start = spin; 
  for (let i = 0; i < kcal[day].length; i++) { // Draw today's food sections.
    let end = start + kcal[day][i] / total * 360; 
    stroke(colors[meals[day][i]]); 
    strokeWeight(80); 
    arc(300, 300, 280, 280, start, end); 
    start = end; 
	  
  } // End frosting loop.
  start = spin; // Return to the first section.
  noStroke(); 
  fill("#493B30");
  textSize(10); // Food label size.
  for (let i = 0; i < kcal[day].length; i++) { // Add today's labels
    let end = start + kcal[day][i] / total * 360; // Section end
    let middle = (start + end) / 2; 
    let r = 130 + (i % 2) * 20; // Alternationi
    text(foods[day][i], 300 + cos(middle) * r, 300 + sin(middle) * r); // Move labels
    start = end; // Next label.
  } // End label loop.
  textSize(18); // Day size
  text(days[day], 300, 284); // Day in the hole
  textSize(12); // Total size
  text("~" + total + " kcal", 300, 313); // Estimated daily total.
  textSize(24); 
  text("A Week", 300, 48); 
  textSize(12); 
  
  for (let i = 0; i < colors.length; i++) { //color key.
    fill(colors[i]); // Meal color
    circle(130 + i * 170, 535, 10); // Key dot
    fill("#493B30"); // Key text color.
    text(times[i], 130 + i * 170, 555); // Time group.
  } 
} 

function mousePressed() { // click to change
  if (mouseX >= 0 && mouseX <= width && mouseY >= 0 && mouseY <= height) {
    day = (day + 1) % days.length; // Return to Thursday after Wednesday.
  } 
} 