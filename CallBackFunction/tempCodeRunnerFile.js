
//// if we have single parameter no need of ()
// const squared=num=>num*num;
// console.log(squared(8));

// const greeting=()=>{
//     return {
//         name:"nigam",
//         age:21,
//     }
// }
// console.log(greeting());

//=> arraw k baad curly braces k baad return karna hota otherwise error
// const greeting=()=>({name:"nigam",age:21});
// console.log(greeting());

// function method 4
//IIFE-->immediately invoked function

// (function greeting(){
//     console.log("HelloJi");
// })();

// (()=>{
//     console.log("HelloJi");
// })();




// CALL BACK FUNCTION
// ek function k andar argument as funciton pass karenge

function greet(){
    console.log("hello ji, kaise ho");
}

function meet(callback){
    console.log("i am going to meet someone");
    callback();

    //code hota jisko execute karana hota 
    console.log("nigam boss");