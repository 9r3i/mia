// worker.test.js
const myWorker = new Worker('files/js/worker.js');

document.body.innerHTML='';

let button=div('button').text('Get').appendTo(document.body);
button.input=div('input').appendTo(document.body);
button.clickOn(function(){
  // Send data to the worker to start the job
  myWorker.postMessage(this.input.value);
});

// Receive the result when the worker finishes
myWorker.onmessage = function (event) {
  pro('Result from worker:', event.data);
  
  // Optional: stop the worker to free up memory when done
  //myWorker.terminate();
};

// Handle any errors inside the worker
myWorker.onerror = function (error) {
  pro('Worker error:', error.message);
};

/* html pre dom */
function pro(){
  let res=[];
  for(let s of arguments){
    res.push(typeof s==='string'?s:JSON.stringify(s,null,4));
  }
  let el=document.createElement('pre'),
  content=document.querySelector('.content');
  if(content){
    content.append(el);
  }else{
    document.body.append(el);
  }
  el.innerText=res.join('\n---\n');
  el.style.border='1px solid #ccc';
  el.style.padding='5px';
  el.style.margin='5px';
  el.style.color='#555';
  el.style.whiteSpace='pre-wrap';
  el.style.wordBreak='break-all';
  el.style.fontSize='13px';
  return el;
}

/* element creator -- standalone */
function div(name='div',attr={},children=[]){
  name=typeof name==='string'?name.toLowerCase():'div';
  attr=typeof attr==='object'&&attr!==null?attr:{};
  children=Array.isArray(children)?children:[];
  let main=document.createElement(name),
  notext=['option','a'];
  /* set attributes */
  for(let k in attr){
    main.setAttribute(k,attr[k]);
  }
  /* add children */
  for(let child of children){
    main.append(child);
  }
  /* add object property and method */
  main.attr=attr;
  main.html=function(html=''){
    this.innerHTML=html;
    return this;
  };
  main.text=notext.indexOf(name)>=0?''
    :function(text=''){
    this.innerText=text;
    return this;
  };
  main.content=function(content=''){
    this.textContent=content;
    return this;
  };
  main.appendTo=function(el){
    if(typeof el==='object'&&el!==null
    &&typeof el.append==='function'){
      el.append(this);
    }return this;
  };
  main.clickOn=function(cb){
    if(typeof cb==='function'){
      this.onclick=cb;
    }return this;
  };
  main.on=function(ev,cb){
    cb=typeof cb==='function'?cb:function(){};
    this.addEventListener(ev,cb,false);
    return this;
  };
  /* return the element object */
  return main;
}
