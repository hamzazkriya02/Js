class User{
  constructor(username){
    this.username = username
  }

  logMe(){
    console.log(`Usernsme:${this.username}`);
    
  }

    static createId (){                                              // Static is used for hide 
    return "124"
  }
}

const hamza = new User ("hamza")
//console.log(hamza.createId());

class Teacher extends User {
    constructor(username,email){
       super(username)
       this.email = email
    }
}
const samsung = new Teacher("samsung","S@phone.com")
console.log(samsung.createId());
