// function handleClick(){
//     const ele=document.getElementById("first");
//     ele.textContent="Diwali aayi Nigam ji Ghar chalo";
// }



// ye bhi sahi nahi hai ye dusre wale ko overwrite kar dega
const ele=document.getElementById("first");
// ele.onclick=function handleClick(){
//     ele.textContent="Diwali aai Nigam ji ghar chalo";
// }

// events:-> click,dblclick,mousedown,mouseup,mousemove,mouseenter,mouseleave
// ele.addEventListener('click',()=>{
//     ele.textContent="Diwali aai Nigam ji ghar chalo";
// })
// ele.addEventListener('click',()=>{
//     ele.style.backgroundColor="red";
// })



// const child1=document.getElementById("child1");
// child1.addEventListener('click',()=>{
//    child1.textContent="I am clicked";
// })

const parent=document.getElementById("parent");
// console.log(parent.children);
parent.addEventListener('click',(e)=>{
    // console.log(e.target);
    e.target.textContent="i am clicked";
})


// agar event remove karni ho to

// parent.handleClick('click',(e)=>{
//     // console.log(e.target);
//     e.target.textContent="i am clicked";
// })
// parent.addEventListener('click',handleClick);
// parent.addEventListener('click',handleClick);

// agar at least ek baar chalani  ho to

// const parent=document.getElementById("parent");
// // console.log(parent.children);

// parent.handleClick('click',(e)=>{
//     // console.log(e.target);
//     e.target.textContent="i am clicked";
//     parent.removeEventListener('click',handleClick);
// })
// parent.addEventListener('click',handleClick);

// for(let child of parent.children){
//     console.log(child);
//     child.addEventListener('click',()=>{
//         child.textContent="I am clicked";
//     })
// }


// Event Bubling process
// capture phase on hai : Top se down aaoge : Us time pe event ko trigger kar diya jayega
// capture pghase off hai : event hai usko down to up (bubbling phase bolte hai, tab trigger kiya jayega)
// const grandparent=document.getElementById("grandparent");
// grandparent.addEventListener('click',()=>{
//     console.log("grandparent is clicked");
// })

// const parent=document.getElementById("parent");
// parent.addEventListener('click',()=>{
//     console.log("parent is clicked");
// })

// const child=document.getElementById("child");
// child.addEventListener('click',()=>{
//     console.log("child is clicked");
// })