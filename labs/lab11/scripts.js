// Feature E (Showtime countdown) - Sheep Counter

let sheep = 20;  // How many sheep are left (starts at 20)


// ---------- ELEMENTS ----------
const message = document.getElementById("message");  // The message under the buttons
const count = document.getElementById("count");      // The sheep number in the second box
const title = document.getElementById("title");      // Heading at top

// ---------- FUNCTIONS ----------

// countSheep: runs when "Count Sheep" is clicked
// Takes away one sheep, but stops at 0
function countSheep() {
  if (sheep > 0) {                         // Only count down if sheep are left
    sheep = sheep - 1;                     // Take away one sheep
  }
  count.textContent = sheep;               // Show the new number on the page

  if (sheep === 0) {                       // All sheep counted?
    message.textContent = "Sleep time!";   // Yes: show this message - Sleep time!
  } else if (sheep === 1) {              // 1 Sheep left? 
      message.textContent = "Almost asleep...";   // Yes: show this message - Almost asleep...
  } else {
    message.textContent = "Ready";         // No: keep showing Ready
  }
    drawSheep();                           // Update sheep row
}

// resetSheep: runs when "Reset" is clicked
// Puts everything back to the start
function resetSheep() {
  sheep = 20;                              // Back to 20 sheep
  count.textContent = sheep;               // Show 20 on the page
  message.textContent = "Ready";           // Message back to Ready
  drawSheep();                             // Refill sheep row
}

// drawSheep: shows the row of sheep in the heading
// 🐑 = sheep left, 💤 = sheep counted
// Claude AI was used to assist with figuring out the for line

function drawSheep() {
    let symbols = "";                           // Starts with an empty row
    for (let spot = 1; spot <= 20; spot++) {    // Repeat it 20 times, once per sheep
      if (spot <= sheep){                       // Is this count sheep still left?
        symbols = symbols + "🐑";              // Yes: add a sheep
      } else {
        symbols = symbols + "💤";              // No: Add the zzz
      }
    }
    title.textContent = symbols;               // Put row in heading
}



// ---------- BUTTONS ----------
// Connects each button to its function
document.getElementById("action1").addEventListener("click", countSheep);  // Count Sheep button
document.getElementById("action2").addEventListener("click", resetSheep);  // Reset button