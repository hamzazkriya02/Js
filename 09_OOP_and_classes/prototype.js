// let myName = 'HamzaZakriya             '

// console.log(myName.truelength);



let myHeros = ['thor','spiderman','ironman']

let heroPower = {
    thor : "hammer",
    spiderman : "web",
    ironman : "strong",

    getSpiderPower: function(){
        console.log(`Spidy power is ${this.spiderman}`);
        }
    }
Object.prototype.hamza = function(){
    console.log(`Hamza is present in all objects`);
    
}
Array.prototype.hamza=function(){
    console.log(`hamza says hello `);
    
}
 //heroPower.hamza()
 //myHeros.hamza()


 //  INHERITANCE

 const User = {
    name:"HAmza",
    email:"chai@gmail.com"
 }

  const Teacher = {
    makeVideos:true
  }

  const teacherSupport = {
    isAvailable:false
  }

  const TASupport = {
    makeAssignment : "Js Assignment",
    FullTime:true,
    __proto__:teacherSupport
  }

  //Teacher.__proto__ = User

  //modern syntex

  Object.setPrototypeOf(teacherSupport,Teacher)

  let anotherUserName = 'Chae aur code    '

String.prototype.trueLength = function(){
    console.log(`${this}`);
    console.log(`True length is ${this.trim().length}`);
}

anotherUserName.trueLength()
"hamza".trueLength()