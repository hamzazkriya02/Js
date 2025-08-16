// Primitive datatypes

//  7 types : String ,Number,Boolean,Null,undefined,symbol,bigint

const score = 100 
const scoreValue = 111.3

consIsLoggedIn = true
const OutSideTemp = null
let userEmail;

const id = Symbol('123')
const anotherid = Symbol('123')
console.log(id===anotherid);

const bigNumbers = 7898787676756564546576768n

// Reference (Non-primitive)

//  Arrays,Object,Functions

const heros =["Umer bin khitab,Usman e ghani,Issa"];


let myObj = {
    name : "Hamza",
    age : 18,
}

const myFunction = function(){
    console.log("Hello World");
    
}



// Stack (Primitive),Heap (Non-Primitive)

let  myYoutubename = "hmazaandcode";

let anothername = myYoutubename
anothername = "hamza,code and cofee"

console.log(myYoutubename);
console.log(anothername);

let personOne =  {
    email : "hamza@gmail.com",
    age : 18,
}

let personTwo = personOne
personTwo.email = "hamzahoon@gmail.com"

console.log(personOne);
console.log(personTwo);

