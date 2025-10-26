/*
  This is the JavaScript code for
  "Lab 10: Stopping Loops IF"
  File: /Unit06_Labs/js/lab10firstLoopStopIf.js
*/
function lab10firstLoopStopIf() {
  var number;
  var totalNumber = 0;
  var loop = true;

  while (loop) {
    number = Number(prompt("Please input a number greater than 0. If you want to quit, enter '0'."));
      if (number === 0) {
        loop = false;
      } else if (number < 0){
        document.write("Please input a positive number.\n");
      } else {
        document.write("Number entered: " + number + ".\n");
        totalNumber = totalNumber + number;
      }
  }
  document.write("Total of all numbers entered: " + totalNumber + ".\nGood Bye.\n");

  document.write("The JavaScript file for this page is: " +
                 "\"/Unit06_Labs/js/lab10firstLoopStopIf.js\"");
}

lab10firstLoopStopIf();
