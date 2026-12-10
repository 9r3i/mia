
document.body.innerHTML='';
let button=div('button').text('Submit').appendTo(document.body);
button.input=div('input').appendTo(document.body);
button.clickOn(async function(){
  let value=this.input.value,
  fdata=new FormData;
  fdata.append('text',value);
  fdata.append('exec','sse');
  fdata.append('key','9r3i\\mia');
  let res=await fetch(GLOBALS.host,{
    method:'POST',
    body:fdata,
  }).then(r=>r.text()).catch(e=>JSON.stringify(e));
  //pro('sent',value,res);
});
let sse=new EventSource(GLOBALS.host+'?sse');
sse.onopen=function(e){
  pro('open');
};
sse.onmessage=function(r){
  let data=JSON.parse(r.data);
  pro(data);
};
sse.onerror=function(e){
  pro('close');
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
