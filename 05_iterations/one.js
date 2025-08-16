// For 


for (let i = 0; i < 10; i++) {
    const element = i;
    if (element==5) {
        // console.log("Five is best number");
        
    }
    // console.log(element);
    
}

// console.log(element);

for (let i = 1; i <= 10; i++) {
    //console.log(`Outer loop value: ${i}`);
    
    for (let j = 1; j <= 10; j++) {
        // console.log(`Inner loop value: 4{j} and inner loop ${i}`);
      //  console.log(i + '*'+ j +'=' + i*j);  
    }
    
}  

let myArray = ["flash","Batman","Superman"]
for (let i = 0; i < myArray.length; i++) {
    const element = myArray[i];
    //console.log(element);
    
}

// Break and continue

// for (let index = 1; index <=20 ; index++) {
//     if (index==5) {
//         console.log("Detected five");
//         break
//     }
//     console.log(`Value of i is : ${index}`);
    
// }
for (let index = 1; index <=20 ; index++) {
    if (index==5) {
        console.log("Detected five");
        continue
    }
    console.log(`Value of i is : ${index}`);
    
}