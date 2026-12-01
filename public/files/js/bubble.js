(async function(){
  document.body.innerHTML='';
  let canvas=document.createElement('div');
  canvas.classList.add('bubble-canvas');
  for(let i=0;i<50;i++){
    let child=document.createElement('div');
    child.classList.add('bubble');
    canvas.append(child);
  }
  let button=document.createElement('button');
  button.innerText='Start';
  button.onclick=function(){
    document.body.append(canvas);
    this.remove();
  };
  document.body.append(button);
})();