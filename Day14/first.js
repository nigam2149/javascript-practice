const ele=document.createElement("h2");
ele.textContent="badhiya guru";
ele.id="second";
ele.class="deep";

// before and after
// select element
const element=document.getElementById("first")
element.before(ele)

const ele2=document.createElement("h3");
ele2.textContent="Diwali aa gayi hai";
ele2.id="third";
// when multiple class assign
ele2.classList.add("diwali");
ele2.classList.add("holi");
// ele2.classList.remove("diwali");

ele2.style.backgroundColor="red";
ele2.style.fontSize="20px";

const element2=document.getElementById("second");
element2.after(ele2);
console.log(ele2.getAttribute("id"))

// unorder list me value dalni ho to
// append->last  prepend->pahle  
// const list=document.createElement("li");
// list.textContent="milk";
// const list2=document.createElement("li");
// list2.textContent="cake";
// const list3=document.createElement("li");
// list3.textContent="halua";
// const unorderlist=document.getElementById("listing");
// unorderlist.append(list,list2);
// // unorderlist.append(list2);
// unorderlist.prepend(list3);


const arr=["milk","paneer","tea","tofu"];

const unorderlist=document.getElementById("listing");
const fragment=document.createDocumentFragment();

for(let food of arr){
    const list=document.createElement("li");
    list.textContent=food;
    fragment.append(list)
}
unorderlist.append(fragment);

const s1=document.getElementById("first");
s1.remove() ;