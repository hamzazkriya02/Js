// Import the 'readline' module from Node.js so we can take user input from the terminal
const readline = require("readline");

// Create an interface to read input and write output using the terminal
const rl = readline.createInterface({
  input: process.stdin,  // Where the input will come from (keyboard)
  output: process.stdout // Where the output will be shown (terminal)
});

// Ask the user to enter marks
rl.question("Enter your marks: ", function (input) {
  // Convert the input (which is a string) into a number
  let num = parseInt(input);

  // Check if the entered value is NOT a number or outside the valid range
  if (isNaN(num) || num < 0 || num > 100) {
    console.log("Please enter marks between 0 and 100");
    rl.close(); // End the input process
    return;     // Stop the function here
  }

  // Check the marks and print the correct grade
  if (num >= 80) {
    console.log("Congratulations! You got A+ grade");
  } else if (num >= 70) {
    console.log("You got B grade");
  } else if (num >= 60) {
    console.log("You got C grade");
  } else if (num >= 50) {
    console.log("You got D grade");
  } else {
    console.log("Sorry, you failed");
  }

  // Close the input stream after processing
  rl.close();
});


