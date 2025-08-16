let score = "33"

console.log(typeof score);

let valueInNumber = Number(score)
console.log(  typeof valueInNumber);
console.log(valueInNumber);

// "33" => 33
// "33abc" => NaN
// true => 1;

let isLoggedin = 1
let booleanisLoggedIn = Boolean(isLoggedin)
//console.log(booleanisLoggedIn);

let someNumbers = 88
let stringNumbers = String(someNumbers)
 console.log(stringNumbers);
 console.log(typeof stringNumbers);

/***********************Opertions ********************/

let value = 3
let negValue = -value
// console.log([value,negValue]);


console.log(2+2);
console.log(2-2);
console.log(2*2);
console.log(2**2);

let str1 = "Hamza"
let str2 = "Zakriya"

let str3 = str1 + str2
console.log(str3);
console.log("1"+ 2);
console.log("2"+1);
console.log(1+2+"4");



//  1. Explicit Conversion (Manual)


// | To      | Method             | Example              | Result  |
// | ------- | ------------------ | -------------------- | ------- |
// | Number  | `Number(value)`    | `Number("42")`       | `42`    |
// |         | `parseInt(str)`    | `parseInt("42px")`   | `42`    |
// |         | `parseFloat(str)`  | `parseFloat("3.14")` | `3.14`  |
// | String  | `String(value)`    | `String(123)`        | `"123"` |
// |         | `value.toString()` | `(123).toString()`   | `"123"` |
// | Boolean | `Boolean(value)`   | `Boolean(0)`         | `false` |
// |         | `!!value`          | `!!"hi"`             | `true`  |

//2. Implicit Conversion (Automatic — Coercion)


// | Operation                      | Example         | Result |
// | ------------------------------ | --------------- | ------ |
// | String + Anything → String     | `"5" + 2`       | `"52"` |
// | Arithmetic on strings → Number | `"6" - 2`       | `4`    |
// | Boolean → Number in math       | `true + 1`      | `2`    |
// | null → 0 in math               | `null + 1`      | `1`    |
// | undefined → NaN in math        | `undefined + 1` | `NaN`  |




//3. Special Tricks

// *Strict vs Loose Equality

5 == "5";  // true  (conversion happens)
5 === "5"; // false (no conversion)

// *Convert to Boolean

!!"hello"; // true
!!0;       // false

// *Convert to Boolean

+"42";   // 42
+"abc";  // NaN

// *Convert Array/Object

[1,2].toString(); // "1,2"
//{}.toString();    // "[object Object]"

