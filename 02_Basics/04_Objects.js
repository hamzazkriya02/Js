//const tenderUser = new Object()
const tenderUser = {}

tenderUser.id = "123abc"
tenderUser.name = "Ammar"
tenderUser.isLoggedIn = false

//console.log(tenderUser);

const regularUser = {
    email:"hamza@gmail.com",
    fullname: {
        userfullname: {
            firstname:"Ahmad",
            lastname:"Saddique"

        }
    }
}

 //console.log(regularUser.fullname.userfullname.firstname);


 const obj1 = {1:"a",2:"b"}
 const obj2 = {3:"a",4:"b"}

 //const obj3 = {obj1,obj2}
// const obj3= Object.assign({},obj1,obj2)

const obj3 = {...obj1,...obj2}
//console.log(obj3);

const  Users = [
    {
        id:1,
        email:"hamza@gmail.com"
    },
    {
        id:1,
        email:"hamza@gmail.com"
    },
    {
        id:1,
        email:"hamza@gmail.com"
    },
]

Users[1].email
// console.log(tenderUser);
// console.log(Object.keys(tenderUser));
// console.log(Object.values(tenderUser));
// console.log(Object.entries(tenderUser));

//console.log(tenderUser.hasOwnProperty('isLogged'));


const course = {
    coursename:"JS master",
    price: "999",
    courseInstructor:"Hamza"
}

//course.courseInstructor

const {courseInstructor: instructor} = course
console.log(instructor);


// const navbar =({company})=>{

// }                             Its a destructuring

// navbar(company = "Hamza")


// {
//    "name" : "Hamza",
//    "coursename" : "JS master",
//    "price" : "free"
// }

