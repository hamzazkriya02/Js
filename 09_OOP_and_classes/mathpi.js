//const descriptor = Object.getOwnPropertyDescriptor(Math,"PI")

//console.log(descriptor);

const chai = {
    chaiName:"Vital",
    price:"1500",
    isAvailable:true,

    orderChai : function(){
        console.log("Chai nahi bani");
        
    }
}
console.log(Object.getOwnPropertyDescriptor(chai,"chaiName"));


Object.defineProperty(chai,"chaiName",{
    //writable:false,
    enumerable:true
})
console.log(Object.getOwnPropertyDescriptor(chai,"chaiName"));

for (let [key, value] of Object.entries(chai)) {
    if (typeof value !== 'function') {
        
        console.log(`${key}: ${value}`);
    }
    
}