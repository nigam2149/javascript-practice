// execution context
// 1. memory allocation
// a=undefined
// b=undefined
// addnumber={}
// sumResult1=undefined
// sumResult2=undefined

// 2.Execution context
// a=10
// b=20
// addNumber={functionCode}
// sumResult1=30
// sumResult1=9

// console.log(a);
 var a=10;
 var b=20;
console.log(a);

function addNumber(num1,num2){
    var sum=num1+num2;
    return sum;
}

var sumResult1=addNumber(a,b);
var sumResult2=addNumber(4,5);
console.log(sumResult1,sumResult2);

// let,const
// 1.Memory allocation
// a=<uninitialized> (temporal dead zone)
// b=<uninitialized> (temporal dead zone)

// 2.Execution phase
// a=10
// b=20
// Execution

// console.log(a)
// erroe cannot access a without initialization

let a=10;
const b=20;