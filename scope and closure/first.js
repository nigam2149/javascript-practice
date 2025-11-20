//scope and closure ,HDF

// let a=10;
// const b=10;
  
// // a global scope hai
// if(true){
//     console.log(a);
// }

// // functional scope hai
// function greet(){
//     let c=30;
// }
// console.log(c);
// greet();

{
  var x = 100;
}
 //(NOT block-scoped — this is function-scoped!)
console.log(x);


let global=30;
function greet(){
    // pahle apne andar dekhega phir baad me outside
    let global=40;
    console.log(global);
}
greet();

// function createCounter(){
//     function increment(){
//         console.log("I am increment funciton");
//     }
//     // increment();
//     return increment;
// }

// const count=createCounter();
// count();


// function createCounter(){
//     let count=0;
//     function increment(){
//         count++;
//         return count;
//     }
//     // increment();
//     return increment;
// }
// // console.log(count);
// const counter=createCounter();
// console.log(counter());
// console.log(counter());

let balance=50;
balance+="nigam";
console.log(balance)