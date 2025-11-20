// for each ,filter,reduce,map,set

// const arr=[10,20,30,"Nigam",50];
// arr.forEach((number,index)=>{
//     console.log(number,index,arr);
// })
                

// const arr=[10,20,30,"Nigam",50];
// let sum=0;
// arr.forEach((number)=>{
//     sum+=number;
// })
// console.log(sum);


// Filter

// const arr=[10,20,30,"Nigam",50];
// const newArr=arr.filter((number)=>number>25);
// console.log(newArr);


// const compare = (number) => number > 25;
// const arr = [10, 20, 30, "Nigam", 50];
// arr.filtering = function(compare) {
//     const ans = [];
//     for (let num of this) {
//         if (compare(num)) {
//             ans.push(num);
//         }
//     }
//     return ans;
// }; 
// console.log(arr.filtering(compare));


// mapping

// const arr=[10,20,30,40];
// const newArr=arr.map((number)=>number*2);
// console.log(newArr); 

// const products = [
//   { name: "Laptop", price: 1200, quantity: 5 },
//   { name: "Mouse", price: 25, quantity: 20 },
//   { name: "Keyboard", price: 75, quantity: 15 },
//   { name: "Monitor", price: 300, quantity: 10 },
//   { name: "Phone", price: 800, quantity: 8 },
//   { name: "Tablet", price: 450, quantity: 12 },
//   { name: "Webcam", price: 150, quantity: 10 },
//   { name: "Printer", price: 200, quantity: 6 },
//   { name: "Desk Chair", price: 180, quantity: 4 },
//   { name: "Speakers", price: 90, quantity: 9 }
// ];

// const newProduct=products.filter((product)=>product.price > 100).sort((a,b)=>a.price-b.price).map((product)=>({quantity:product.quantity}));
// console.log(newProduct);




// Reduce--> ek value laake dega 

// const total=products.reduce((accumulator,currenValue)=>{
//     return  accumulator+currenValue.price;
// },0);
// console.log(total);

// const arr = [10, 20, 4, 5, 30, 7];

// const total = arr.reduce((accumulator, currentValue) => {
//   if (currentValue > 10) {
//     return accumulator + currentValue;
//   } else {
//     return accumulator;
//   }
// }, 0);

// console.log(total);



// set
// const arr=[1,22,33,2,22,33,4];
// const s1=new Set(arr);
// console.log(s1);

// const s1=new Set();
// s1.add(2);
// s1.add(2);
// s1.add(3);
// s1.add(4);
// console.log(s1);
// console.log(s1.has(2));
// console.log(s1.size);
// console.log(s1.clear);


// Map
const m1=new Map([["nigam",40],["midhra",2],[2,4],[true,11]]);
m1.set({name:"godhara"},21);
console.log(m1.has(1));
console.log(m1.size);

for(let num of m1){
    console.log(num);
}
 
console.log(m1);


