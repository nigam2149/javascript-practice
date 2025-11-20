const a=document.getElementById("second");
a.addEventListener('click',(e)=>{
   const child=e.target;
   const body=document.getElementById("first"); 
   body.style.backgroundColor=child.style.backgroundColor;
});