// const name = 2
// switch (name) {
//     case 1:
//         console.log("Hamza");
        
//         break;
//     case 2:
//         console.log("Shafi");
        
//         break;


//     default:
//         console.log("Error");
        
//         break;
// }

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
  switch (true) {
  case (num >= 80):
    console.log("Congratulations! You got A+ grade");
    break;
  case (num >= 70):
    console.log("You got B grade");
    break;
  case (num >= 60):
    console.log("You got C grade");
    break;
  case (num >= 50):
    console.log("You got D grade");
    break;
  default:
    console.log("Sorry, you failed");
}

  // Close the input stream after processing
  rl.close();
});


