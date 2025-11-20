const div=document.querySelector('div');
setInterval(()=>{
   let time=new Date();
   console.log(time.toLocaleTimeString());
   div.textContent=time.toLocaleTimeString();
},1000)
// 1000 milliSecond hai har second me change hoga
// setInterval ko ek callback function de shakte ho iska kaam es callback function ko execute karna
