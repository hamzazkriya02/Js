// let myDate = new Date()
// console.log(myDate.toDateString());
// console.log(myDate.toLocaleDateString());
// console.log(myDate.toLocaleTimeString());
// console.log(myDate.toTimeString());

// let myCreatedDate = new Date(2025,0,23)
let myCreatedDate = new Date(2025,0,23,5,3)

//console.log(myCreatedDate.toLocaleString());


let myTimeStamp = Date.now()

//console.log(myTimeStamp);
//console.log(Math.floor(Date.now()/1000));

let newDate = new Date()
//console.log(newDate.getDay()+1);
newDate.toLocaleString('default',{
    weekday: "long",
})