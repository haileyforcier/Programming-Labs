/*
	This is the JavaScript code for
	"Lab 8: While Lab with Known Count"
	File: /Unit06_Labs/js/lab08forKnownCount.js
*/
function lab08forKnownCount() {
  let result;


  for (let counter = 1; counter <= 20; counter++) {
    result = 7 * counter;

    document.write("7 x " + counter + " = " + result, "\n");
  }
  document.write("\nThe JavaScript file that produced this output is: " +
  "\"/Unit06_Labs/js/lab08forKnownCount.js\"");
}


lab08forKnownCount();
