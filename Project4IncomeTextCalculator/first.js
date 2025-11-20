const form=document.querySelector('form');

form.addEventListener('submit',(e)=>{
    e.preventDefault();
   const income=document.querySelector("#income");
   const ammount=parseInt(income.value); 
   
   const result=document.querySelector('h2');

   let totaltax=0;
   if(ammount<=1200000)
       totaltax=0;
   else if(ammount<=1600000)
       totaltax=(ammount-1200000)*0.15;
   
    else if(ammount<=2000000)
        totaltax=(ammount-1600000)*0.15+60000;
    
    else
        totaltax=(ammount-2000000)*0.25+60000+80000;
    
    result.textContent=`Total Tax: ${totaltax}`;
    form.reset();
})