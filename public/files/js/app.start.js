
(async function(){
doc('html').dataset.size='22';
doc('html').lang='en-US';
doc().innerHTML=AppHTML.basicUI;

pro({
  test:'mantap'
})
  
})();


/* ===================[ basic ]=================== */
function basic(){
  
}

/* sleep -- standalone */
function sleep(ms){
  return new Promise(resolve=>{
    setTimeout(resolve,ms);
  });
}

/* html pre dom -- standalone */
function pro(){
  let res=[];
  for(let s of arguments){
    res.push(typeof s==='string'?s:JSON.stringify(s,null,4));
  }
  let id='pro-'+(new Date).toISOString().substr(0,10),
  old=document.getElementById(id),
  el=old||document.createElement('pre'),
  closer=document.createElement('div');
  document.body.append(el);
  el.id=id;
  el.innerText=res.join(' -- ');
  el.style.border='0px none';
  el.style.padding='5px';
  el.style.margin='0px';
  el.style.color='#555';
  el.style.backgroundColor='#eed';
  el.style.whiteSpace='pre-wrap';
  el.style.wordBreak='break-all';
  el.style.fontSize='13px';
  el.style.position='fixed';
  el.style.zIndex='99999';
  el.style.width='100vw';
  el.style.height='100vh';
  el.style.top='0px';
  el.style.left='0px';
  el.style.right='0px';
  el.style.bottom='0px';
  if(!el.closer){
    closer.innerHTML='+';
    closer.style.position='absolute';
    closer.style.bottom='10px';
    closer.style.right='10px';
    closer.style.transform='rotate(45deg)';
    closer.style.backgroundColor='#b33';
    closer.style.color='#ddd';
    closer.style.fontSize='20px';
    closer.style.fontWeight='bold';
    closer.style.borderRadius='20px';
    closer.style.width='20px';
    closer.style.height='20px';
    closer.style.padding='1px 0px'
    closer.style.lineHeight='20px';
    closer.style.textAlign='center';
    closer.onclick=function(){
      this.parentNode.remove();
    };
    el.append(closer);
    el.closer=closer;
  }
  return el;
}

/* element selector -- standalone */
function doc(tagname='body',all=false){
  if(tagname=='body'){return document.body;}
  if(tagname=='head'){return document.head;}
  if(tagname=='html'){return document.documentElement;}
  return all
    ?document.querySelectorAll(tagname)
    :document.querySelector(tagname);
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


