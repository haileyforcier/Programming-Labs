/*
  This is the JavaScript code for
  "Lab 6: Arrays"
  File: /Unit06_Labs/js/lab06arrays.js
*/
function lab06Arrays() {
  // initialize array to store student usernames
  let studentUser = [];

  // prompt for userInput until "done" is entered
  let userInput = prompt("Please enter student username and enter 'done' to finish:");

  while (userInput !== "done") {
    studentUser.push(userInput);
    userInput = prompt("Please enter another student username, or type 'done' to finish:");
  }

  let totalNumberRecords = studentUser.length
  let studentEmails = [];

  for (let i = 0; i < totalNumberRecords; i++) {
    studentEmails.push(studentUser[i] + "@student.cvtc.edu");
  }

  document.write("You entered " + totalNumberRecords + " usernames. Here are the email addresses:", "\n", "\n");
  for (let i = 0; i < totalNumberRecords; i++) {
    document.write(studentEmails[i], "\n");
  }
}

lab06Arrays();
