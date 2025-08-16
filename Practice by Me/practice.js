// Print out All Even Numbers till 100

for (let i = 0; i < 100; i+=2) {
    if (i%2 ===0) {
        console.log(i);
        
    }
    
}

/* Write a program that prints numbers from 1 to 50.
  For multiples of 3, print "Fizz" instead of the number, and for multiples of 5, print "Buzz". 
 For numbers divisible by both 3 and 5, print "FizzBuzz" */

 for (let i = 1; i <= 50; i++) {
  if (i % 3 === 0 && i % 5 === 0) {
    console.log("FizzBuzz");
  } else if (i % 3 === 0) {
    console.log("Fizz");
  } else if (i % 5 === 0) {
    console.log("Buzz");
  } else {
    console.log(i);
  }
}


 //Given an array of numbers, write a function that returns the sum of all even numbers.

 function sumEven(arr) {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
      sum += arr[i];
    }
  }
  return sum;
}

console.log(sumEven([2, 3, 4, 7, 10])); 


//Write a function that checks whether a given number is prime or not.

function isPrime(num) {
  if (num <= 1) return false;

  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }

  return true;
}

console.log(isPrime(7));  
console.log(isPrime(12)); 


//Create an array of 5 numbers. Write a program to find the maximum and minimum values using a loop.

const arr = [10, 35, 5, 87, 24];
let max = arr[0];
let min = arr[0];

for (let i = 1; i < arr.length; i++) {
  if (arr[i] > max) max = arr[i];
  if (arr[i] < min) min = arr[i];
}

console.log("Max:", max); 
console.log("Min:", min); 


//Write a loop that prints out only the odd numbers from 1 to 100

for (let i = 1; i <= 100; i++) {
  if (i % 2 !== 0) {
    console.log(i);
  }
}

// 📦 Functions, Arrays, and Objects
// Write a function that accepts an array of student objects like:

// js
// Copy
// Edit
// { name: "Ali", marks: 80 }
// and returns the average marks.

const students = [
  { name: "Ali", marks: 80 },
  { name: "Sana", marks: 65 },
  { name: "Iqra", marks: 90 },
];

function averageMarks(students) {
  let total = 0;
  for (let i = 0; i < students.length; i++) {
    total += students[i].marks;
  }
  return total / students.length;
}

console.log(averageMarks(students)); 


// Create an object that represents a car with properties like make, model, year. Write a function that prints all the key-value pairs of the object.

const car = {
  make: "Toyota",
  model: "Corolla",
  year: 2020,
};

function printCarDetails(obj) {
  for (let key in obj) {
    console.log(`${key}: ${obj[key]}`);
  }
}

printCarDetails(car);


// Write a function that accepts a string and returns true if it’s a palindrome (e.g., "madam", "racecar").

function isPalindrome(str) {
  const reversed = str.split('').reverse().join('');
  return str === reversed;
}

console.log(isPalindrome("madam"));    
console.log(isPalindrome("hamza"));


// Write a function that accepts a string and returns true if it’s a palindrome (e.g., "madam", "racecar")

function removeDuplicates(arr) {
  const unique = [];
  for (let i = 0; i < arr.length; i++) {
    if (!unique.includes(arr[i])) {
      unique.push(arr[i]);
    }
  }
  return unique;
}

console.log(removeDuplicates([1, 2, 2, 3, 4, 4, 5])); 


// Create an array of numbers and use a loop to reverse the array manually (without using .reverse())

const numbers = [10, 20, 30, 40, 50];
const reversed = [];

for (let i = numbers.length - 1; i >= 0; i--) {
  reversed.push(numbers[i]);
}

console.log(reversed); 
