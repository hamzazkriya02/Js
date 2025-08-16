
function sayMyname(){
    console.log("H");
    console.log("a");
    console.log("m");
    console.log("z");
    console.log("a");

}
//sayMyname()

// function addTwonumbers(number1,number2){
//     console.log(number1 + number2);
// }
function addTwonumbers(number1,number2){
    // let result = number1 + number2
    //return result
    return number1+number2
}
    
const result =addTwonumbers(3,4)
//console.log("Result:",result);

function loginUserMessage(username = "Harry"){
    if (!username) {
        console.log("Please enter a username");
        return
        
    }
    return `${username} just logged in`
}
//console.log(loginUserMessage("Hamza"))
//console.log(loginUserMessage("Hamza"))


function calculateCardPrice(...num1){
   return num1
}
//console.log(calculateCardPrice(200,400,500,2000,5000));
const user = {
    username:"Hamza",
    price:199
}

function handlaObject(anyObj){
    //console.log(`Username is ${anyObj.username} and price is ${anyObj.price}`);
    
}
//handlaObject(user)
handlaObject({
    username:"Hamu",
    price:400
})

const myNewArray = [200,400,500]

function returnSecondValue(getArray){
    return getArray[1]
}
//console.log(returnSecondValue(myNewArray));
//console.log(returnSecondValue([200,400,500]));


// function grosseryPrices(num1,num2,num3){
//     return num1+num2
                                                  //  My Practice
// }
// console.log(grosseryPrices(200,100));



