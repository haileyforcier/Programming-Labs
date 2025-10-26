/*
  This is the JavaScript code for
  "Lab 4: Your First While Loop"
  File: /Unit06_Labs/js/lab04firstWhileLoop.js
*/
function lab04firstWhileLoop() {
  // Initialize counter to 0
  let counter = 0;

  // While loop to prompt 5 times
  while (counter < 5) {
    // promp for input
    let userInput = prompt("Please enter something:");

    // display user input
    console.log("You entered:", userInput);

    // increment counter
    counter++;
    document.write("\n", "Thank you for participating!");
  }
  
  document.write("\nThanks for participating!\nThe JavaScript file generating this output is: " +
  "\"/Unit06_Labs/js/lab04firstWhileLoop.js\"");
}


lab04firstWhileLoop();
