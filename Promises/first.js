// console.log("hello world start");

// const p1=fetch("https://api.github.com/users");

// // fullfilled , reject
// const p2=p1.then((response)=>{
//     return response.json();
// })

// p2.then((data)=>{
//     console.log(data);
// })


// Promise Chaining

// fetch("https://api.github.com/users")
//   .then((response) => {
//     return response.json();
//   })
//   .then((data) => {
//     //console.log(data); 

//     const parent=document.getElementById("first");
    
//     for(var i=0;i<30;i++){
//     const image=document.createElement('img');
//     image.src=data[i].avatar_url;
//     image.style.height="100px";
//     image.style.width="100px";
//     parent.append(image);
//     }
    
//   });



// promise Creation

// const p1=new Promise((resolve,reject)=>{
//     resolve("hello");
// })
// console.log(p1);

const p1=new Promise((resolve,reject)=>{
    reject("hello");
})
p1.then((response)=>{
    console.log(response);
}).catch((error)=>{
    console.log(error);
})