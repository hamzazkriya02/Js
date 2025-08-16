

const user = {
    username: "Hamza",
    loginCount: 8,
    signedIn: true,

    getUserDetails: function(){
        console.log("Got user details from database");
        
    }
}

//console.log(user.username);
//console.log(user.getUserDetails());

function User(username,loginCount,isLoggedIn){
    this.username= username
    this.loginCount = loginCount
    this.isLoggedIn = isLoggedIn
    return this
}

const userOne = new User("HAmza",15,false)
const userTwo =new User('hamzacode',20,true)
console.log(userOne);
console.log(userTwo);

