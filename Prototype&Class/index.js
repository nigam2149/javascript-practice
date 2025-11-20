// const obj={
//     name:"Niagm",
//     age:21,
//     greet: function(){
//         console.log("Hello ji");
//     }
// };
// const obj2={
//     account:30
// }
// obj2.__proto__ = obj
// //console.log(obj2.name);
// //console.log(obj.hasOwnProperty("name"));
// //console.log(obj.name);

// const obj1={
//     name:"Nigam",
//     age:30,
//     greet:function(){
//         console.log(`Hello ${this.name}`);
//     }
// }

// Parent Class
class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    sayHi() {
        console.log(`Hi ${this.name}`);
    }
}

// Child Class
class Customer extends Person {
    constructor(name, age, account, balance) {
        super(name, age);       // call parent constructor
        this.account = account;
        this.balance = balance;
    }

    checkBalance() {
        return this.balance;
    }
}

// Parent class instance
const person1 = new Person("Rohit", 20);
console.log(person1.name);   // Output: "Rohit"
person1.sayHi();              // Output: "Hi Rohit"

// Child class instance
const cust1 = new Customer("Rohit", 20, 101, 5000);
cust1.sayHi();                // Inherited method -> Output: "Hi Rohit"
console.log(cust1.account);   // Output: 101
console.log(cust1.checkBalance()); // Output: 5000
