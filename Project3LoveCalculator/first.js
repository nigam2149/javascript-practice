const form=document.querySelector('form');

form.addEventListener('submit',(e)=>{
    e.preventDefault();
    const Name=document.getElementById('name');
    const Caste=document.getElementById('caste');

    const l1=Name.value.length;
    const l2=Caste.value.length;

    const result=Math.pow(l1+l2,3)%101;
    document.querySelector('h2').textContent=`Result: ${result}`;
    form.reset();
})