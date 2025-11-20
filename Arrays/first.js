// // Arrays
// let marks1=100;
// let marks2=50;
// let marks3=70;
// let marks5=90;

// let marks=[100,50,70,90];
// console.log(marks)
// console.log(marks.length)

// //heterogeneous element
// let arr=[10,'nigam',true]
// console.log(arr)
// console.log(arr[0])

// // non primitive always object type
// console.log(typeof arr)

// // primitiv-> non mutable
// // Non primmitive -> mutable
// arr[1]=10;
// console.log(arr)

// // push used to insert at end
// arr.push(9)
// console.log(arr)

// // delete at last
// arr.pop();
// console.log(arr)

// add and delete at start
// arr.unshift(8)
// console.log(arr)

// arr.shift();
// console.log(arr)

// iteration on array
// let arr=[10,20,50,90,11]

// for(let i=0;i<arr.length;i++){
//     console.log(arr[i])
// }
// for of loop
// for(let num of arr){
//     console.log(num) 
// }

// object --> copy by referrence hota hai
// let arr=[10,20,30,40];
// let arr2=arr;
// arr2.push(30);
// console.log(arr)

// const arr=[10,20,30,40];
// arr[0]=20;
// console.log(arr);

//slicing
// console.log(arr.slice(1,3))
// const arr2=arr.slice(1,3);
// console.log(arr2)
// console.log(arr)

//splice
// console.log(arr.splice(1,3))
// console.log(arr)

// const arr=[10,30,50,90,11];
// const arr2=arr.splice(1,3,"Nigam","Boss")
// console.log(arr2)
// console.log(arr)

// const arr=[10,20,30,40]
// const arr1=["nigam",'mishra']
// const arr2=[1,2,3,4];
// const arr2=arr.concat(arr1);
// console.log(arr2)

// const arr3=[arr,arr1,arr2];
// const arr3=[...arr,...arr1,...arr2]
// console.log(arr3);

// const names=["nigam",'mishra','jai ho']
// console.log(names.toString());
// console.log(typeof names.toString());
// console.log(names.join(','));

// const names=["nigam",'mishra','jai ho']
// console.log(names.indexOf('nigam'))
// console.log(names.lastIndexOf('nigam'))
// console.log(names.includes("Nigam"))

// sort on the basis of ascii
// const names=["zack","allo","nigam",'mishra','jai ho',"Zebra"]
// names.sort()
// names.reverse()
// console.log(names)


// const a=[10,20,30,40];

//ascending for descending (b-a)
//-ve aaya (a-b) to a pahle aur b baad me
//+ve aaya (a-b) to b pahle aur a baad me
// a.sort((a,b)=>a-b)
// console.log(a)

// const arr=[10,20,30,40,[50,60,70],90];

// const arr1=[10,20,30,40,[50,60,[100,200],70],90];
// console.log(arr[4])
// console.log(arr[4][0])
// console.log(arr1[4][2][1])

// flat
// const a=arr1.flat(Infinity);
// console.log(a);





