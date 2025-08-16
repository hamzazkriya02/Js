//                              Non Primitive Data types        

//   Def => " Non Prmitive data types are data types that:
//*    1. Store Multiple Values or complex data
//*   2. Are mutable
//*    3. Can have methods and properties 

// Simple Analogy to remember a difference btw Primitive and Non Primitive Data Types 
//*  => Primitive --- A single book (the actual book which is in your hand)
//*  => Non Primitive --- A library card (it points to where the books stored)

//   Types of Non Primitive
//*  1. Objects ({}) => Used to store collection of key-value pairs
        
         let person = {
            name:"Coder HZ",
            age:"20",
            isStudent:true

         }
         console.log(person.name);  
         console.log(person.age);
         console.log(person.isStudent);
         
//*  2. Array([]) => Used to stored ordered lists of of values

          let fruits = ["Apple","Banana","Orange","Mango"]
          console.log(fruits[2]);
          
//*  3. Function(function) => A callable objects that executes a block of code 

           function hey(name){
            return `Hey dear,${name}!`
           }
        console.log(hey("CoderHz"));
        