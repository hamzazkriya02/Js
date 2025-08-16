const promiseOne = new Promise(function(resolve,reject){
    //Do an async task
    // DB calls
    // Network
    setTimeout(function () {
        console.log('Async task is complete');
        resolve()
    },1000)                                             // .then belong to resolve
})

promiseOne.then(function(){
    console.log('Promise consumed');
    
})




new Promise (function(resolve,reject){
    setTimeout(function(){
        console.log('Async task two');
        resolve()
        
    },1000)
}).then(function(){
    console.log('Async two resolved');
    
})

const promiseFive  = new Promise(function(resolve,reject){
    setTimeout(function(){
        resolve({username:"hamzazakriya02", email:"hamzazakriya91@gmail.com"})
    },1000)
    
})

promiseFive.then(function(user){
  console.log(user);
  
})

const promiseSix = new Promise(function(resolve,reject){
    setTimeout(function(){
        let error = false
        if (!error) {
            resolve({username:"hamza02", email:"hamzahoon@gmail.com"})
        }else{
            reject('Error, Something went wrong')
        }
    },1000)
})
 promiseSix.then((user)=>{
     console.log(user);
     return user.username
     
}).then((username)=> {
    console.log(username);
    
}).catch(function(error){
    console.log(error);
    
}).finally(()=>{
    console.log("The promise is eithor resolved or rejected");
    
})


const promiseSeven = new Promise(function(resolve,reject){
    setTimeout(function(){
        let error = true
        if (!error) {
            resolve({username:"javascript", password:"321"})
        }else{
            reject('Error, JS went wrong')
        }
    },1000)
})

async function consumepromiseSeven(){
   try {
    const response =   await promiseSeven
   console.log(response);
   } catch (error) {
    console.log(error);
    
   }
   
} 
consumepromiseSeven() 


// async function getAllUsers() {
//  try {
//       const response = await fetch('https://jsonplaceholder.typicode.com/users')
//       const data = await response.json() 
//       console.log(data);
      
//  } catch (error) {
//     console.log('E:',error);
    
//  }
// }
// getAllUsers()

fetch('https://jsonplaceholder.typicode.com/users')
.then((response)=>{
    return response.json()
})
.then((data)=> {
    console.log(data);
    
})
.catch((error)=> {
    console.log(error);
    
})