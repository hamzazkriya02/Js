const useremail = []

if (useremail) {
    console.log("Got User  email");
    
}
else{
    console.log("Dont have User Email");
    
}

// Truthy Value => "0",'false'," ",{},[],function(){},

 // Falsy Value => false,0,-0,0n,"",null,undefined,NaN

//   if (useremail.length===0) {
//     console.log("Array is empty");
    
//   }

const emptyObj = {}

if (Object.keys(emptyObj).length===0) {
  console.log("Obj is empty");   
} 

// Nullish Coalescing Operator (??): null undefined

let val1;
// val1=5??10
// val1 = null??10
// val1= undefined??15
val1=null??10??15

console.log(val1);

// Ternary Operator
//condition ? true : false

const iceTeaPrice = 100
iceTeaPrice<=80 ? console.log("less than 80") : console.log("more than 80");

