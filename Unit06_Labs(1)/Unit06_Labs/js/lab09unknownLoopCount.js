/*
  This is the JavaScript code for
  "Lab 9: Unknown Loop Count"
  File: /Unit06_Labs/js/lab09unknownLoopCount.js
*/
function lab09unknownLoopCount() {
  var number;
  var total = 0; 

  while (number !== 0) {
    number = Number(prompt("Please enter a number."));
    total = total + number;
    document.write("Number entered: " + number , "\n");
  } 
  document.write("Total of all numbers entered: " + total ,"\nGood bye!\n");

  document.write("The JavaScript file for this page is: " +
    "\"/Unit06_Labs/js/lab09unknownLoopCount.js\"");
}

lab09unknownLoopCount();
