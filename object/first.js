//object
// key value
// const user={
//     name:"Nigam",
//     age:20,
//     emailId:"nigammishra@2149",
//     ammount:3400,
//     "home address":"gorakhpur"
// }
//CRUD Operation
// console.log(user)

//Read
// console.log(user.age)

//Update
// user.aadhar=1234;
// console.log(user);

// user.age=21;
// console.log(user)

//Delete
// delete user.emailId;
// console.log(user);

// console.log(user['name']);
// console.log(user.name);
// console.log(user["home address"]);

// const user={
//     name:"Nigam",
//     age:20,
//     emailId:"nigammishra@2149",
//     ammount:3400,
//     "home address":"gorakhpur"
// }
// object copy by ref. karta hai
// const user2=user;
// user2.age=19;
// console.log(user);

//Important hai teeno
// console.log(Object.keys(user));
// console.log(Object.values(user));
// console.log(Object.entries(user));

// loop 

// for in loop
// for(let keys in user){
//     console.log(keys,user[keys]);
// }

// const user={
//     name:"Nigam",
//     age:20,
//     emailId:"nigammishra@2149",
//     ammount:3400,
//     "home address":"gorakhpur"
// }

// const name=user.name;
// const age=user.age;
// console.log(name,age);

//object ko destructuring karna
// const{name,age}=user;
// console.log(name,age);
//  OR
// const{name:userName,age:userAge}=user;
// console.log(userName,userAge);

// array destructuring
// const arr=[10,20,30,40,50];
// const [first,second]=arr;
// console.log(first,second);

// for of loop array k user lagta hai kewal
// const tempArr=Object.keys(user);

//keys
// for(let keys of tempArr){
//     console.log(keys);
// }

//values
// for(let values of Object.values(user)){
//     console.log(values);
// }

// key,value
// for(let values of Object.entries(user)){
//     console.log(values);
// }
// for(let [keys,values] of Object.entries(user)){
//     console.log(keys,values);
// }

// function in object
// const user={
//     name:"Nigam",
//     age:20,
//     emailId:"nigammishra@2149",
//     ammount:3400,
//     greeting:function(){
//        console.log(`strike is comming ${this.name}`);
//        return 20;
//     }
// }
// const va=user.greeting();
// console.log(va);


// object k andar object
//nested object
// const user={
//     name:"Nigam",
//     age:20,
//     emailId:"nigammishra@2149",
//     ammount:3400,
//     address:{
//         city:"gorakhpur",
//         state:"uttar pradesh"
//     }
// }
// console.log(user)
// console.log(user.address)
// console.log(user.address.city)

// independent copy banana ho (shallow copy) 
// sirf 1 label ko handle karega nested walo ko nahi
// nested me dono change hoga

// const user2={...user};
// user2.name="mohan";

// console.log(user);
// console.log(user2)


// Deep copy ab nested me change nahi hoga
// const user2=structuredClone(user);
// user2.address.city="Deoria";
// console.log(user);
// console.log(user2);

// you can make key as int also
// key-> string || symbol
// const sym=Symbol("id");
// const user={
//     name:"Niigam",
//     age:20,
//     0:100,
//     2:"nigam",
//     [sym]:"hello ji"  
// }
// console.log(user)
// console.log(user[0]);
// console.log(user["0"]);
// console.log(user[sym])

