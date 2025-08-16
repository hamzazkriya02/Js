// let , var ,const
//var c = 300
let a = 300

if (true) {
  let a = 10;
  const b = 20;
  //console.log("Inner: ",a);
  
}                                          

//console.log(a);
//console.log(b);
//console.log(c);


function one(){
    const username = "Hamza"

    function two(){
        const website =  "Youtube"
        console.log(username);
        
    }
    //console.log(website);

    two()
    
}
//one()
if (true) {
    const username = "Hamza"
    if (username==="Hamza") 
        {
        const website = "Youtube"
        //console.log(username+website);
        
    }
    //console.log(website);
    
}
//console.log(username);

// ++++++++++++++++++++++++++++ Interesting ++++++++++++++++++++++++++++++++++//

function addOne(num){
    return num+1
}
console.log(addOne(5));


addTwo(5)
const addTwo = function(num){
    return + 2
}

