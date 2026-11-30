

document.body.innerHTML='';
let html=`<div class="bubble-container">
  <div class="shard shard-1"></div>
  <div class="shard shard-2"></div>
  <div class="shard shard-3"></div>
  <div class="shard shard-4"></div>
</div>`,
loader=`<div class="loader-wrapper"><div class="loader">
  <div class="loader-square"></div>
  <div class="loader-square"></div>
  <div class="loader-square"></div>
  <div class="loader-square"></div>
</div></div>`,
button=document.createElement('button');
button.innerText='Bubble';
button.onclick=function(){
  document.body.innerHTML=loader;
};
document.body.append(button);






