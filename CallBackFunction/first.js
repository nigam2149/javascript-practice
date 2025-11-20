// function
// function greeting(){
//     console.log("hello Strike is comming ");
//     return 10;
// }
// console.log(greeting());
// greeting();

// function addNumber(num1,num2,num3=0,num4=0){
//     const sum=num1+num2+num3+num4;
//     console.log(sum);
// }

// rest operator Important
// function addNumber(...num){
//     //console.log(num);
//     let sum=0;
//     for(let n of num){
//         sum+=n;
//     }
//     console.log(sum);
// }
// addNumber(4,3);
// addNumber(1,2,3)
// addNumber(1,2,3,4)

// rest and spread operator
    
// rest operator-->catch karne k liye 
// spread opearotor-->arrya ko khel  deta hai

// 2nd method of function creation
//function : expression

// 1st method me function call function initialization k pahle ya baad me karne kuch fark nahi padega but 2nd method me error aa jayega
// due to hosting
// console.log(addNumber(3,4));
// function addNumber(num1,num2){
//     return num1+num2;
// }

// 2nd method
// const addNumber=function(num1,num2){
//     return num1+num2;
// }
// console.log(addNumber(3,4));

// 3rd method
// arrow function
// const addNumber = (num1,num2)=>{
//     console.log("hello ji");
//     return num1+num2;
// }

// console.log(addNumber(2,3));
// const add=(num1,num2)=>num1+num2;
// console.log(add(2,3));

// const square=(num)=>num*num;
// console.log(square(2));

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

// function greet(){
//     console.log("hello ji, kaise ho");
// }

// function meet(callback){
//     console.log("i am going to meet someone");
//     callback();

//     //code hota jisko execute karana hota 
//     console.log("nigam boss");
// }
// // pass as refrence not (greet()) call nahi karna
// meet(greet);

function blinkitOrdrplaced() {
    console.log("we have started preparation");
}

function zomatoOrderPlaced() {
    console.log('we have started preparing your food');
}

function payment(amount, callback) {
    console.log(`${amount} payment has initialized`);
    console.log("payment received");
    callback();
}

payment(500, zomatoOrderPlaced);
payment(300, blinkitOrdrplaced);



 