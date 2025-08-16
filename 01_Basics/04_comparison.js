//                         JavaScript              

//*In JavaScript, comparisons are mainly done with comparison operators,
//*    which check relationships between values and return
//*                   true or false.

//* 1. Equality
// Operator	Description	Example	Result
// ==	Equal (loose, does type conversion)	5 == "5"	true
// ===	Equal (strict, no type conversion)	5 === "5"	false
// !=	Not equal (loose)	5 != "5"	false
// !==	Not equal (strict)	5 !== "5"	true


//* 2. Relational
// Operator	Description	Example	Result
// >	Greater than	8 > 5	true
// <	Less than	8 < 5	false
// >=	Greater than or equal to	8 >= 8	true
// <=	Less than or equal to	8 <= 5	false

//*3. Special comparisons

// NaN is never equal to anything, not even itself:

// NaN === NaN // false


//*To check for NaN, use:

// Number.isNaN(value)

//                            EXAMPLE
let a = 10;
let b = "10";

console.log(a == b);   // true  (type conversion)
console.log(a === b);  // false (different types)
console.log(a > 5);    // true
console.log(a <= 5);   // false

