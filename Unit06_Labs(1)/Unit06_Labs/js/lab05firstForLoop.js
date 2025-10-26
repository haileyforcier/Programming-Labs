/*
  This is the JavaScript code for
  "Lab 5: Your First For Loop"
  File: /Unit06_Labs/js/lab05firstForLoop.js
*/
function lab05firstForLoop() {

  // for loop to prompt user for input 5 times
  for (let counter = 0; counter < 5; counter++) {
    // prompt user for input
    let userInput = prompt("Please enter something:");

    // display user input
    document.write("You entered:", userInput, "\n");
  }

  // display thank you message after the loop completes
  document.write("Thank you for participating!", "\n");
  document.write("The JavaScript file that produces this output is: " +
  "\"/Unit06_Labs/js/lab05firstForLoop.js\"");
};

lab05firstForLoop();
