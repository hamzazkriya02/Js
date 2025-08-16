// ES6

// class User {
//   constructor(username, email, password) {
//     (this.username = username), (this.email = email);
//     this.password = password;
//   }
//   enryptPassword() {
//     return `${this.password}abc`;
//   }
//   changeUsername() {
//     return `${this.username.toUpperCase()}`;
//   }
// }

// const chai = new User("Chai", "user@.com", 1223);
// console.log(chai.enryptPassword());
// console.log(chai.changeUsername());

//behind the scene

function User(username, email, password) {
   this.username = username
   this.email = email;
   this.password = password;
}
User.prototype.enryptPassword = function(){
     return `${this.password}abc`;
}

User.prototype.changeUsername = function(){
     return `${this.username.toUpperCase()}`;
}

const tea =  new User("Tea","hamza@gmail,com",222)
console.log(tea.enryptPassword());
console.log(tea.changeUsername());
