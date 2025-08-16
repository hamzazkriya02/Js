const myNums = [1,2,3]

// const myTotal = myNums.reduce(function (acc,currval){
//     console.log(`acc: ${acc} and currval:${currval}`);
    
//     return acc + currval
// },0)

const myTotal = myNums.reduce( (acc,curr) => acc+curr,0)
console.log(myTotal);


const shoppingCard = [
    {
      itemName: "Js Course",
      price: 999

    },
    {
      itemName: "C++ Course",
      price: 2000

    },
    {
      itemName: "Python Course",
      price: 5000

    }
]

const pricetoPay =shoppingCard.reduce((acc,item)=>acc +item.price,0)

      console.log(pricetoPay);
      