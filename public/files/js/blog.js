/* blog.js -- started at november 30th 2026 */
function blog(){
this.version='1.0.0';
this.host='https://loginspacex-default-rtdb.asia-southeast1.firebasedatabase.app/public/posts.json';
this.data=null;
/* initialize */
this.init=async function(){
  let error={error:true},
  loader=document.createElement('div'),
  text='Loading...',
  progress=document.createElement('progress'),
  style=document.createElement('style');
  style.textContent=this.style()+this.locodeStyle();
  document.head.append(style);
  document.body.innerHTML='';
  loader.classList.add('loader');
  document.body.append(loader);
  for(let i=0;i<text.length;i++){
    let span=document.createElement('span');
    span.innerText=text[i];
    span.setAttribute('style','--char-index:'+i+';');
    loader.append(span);
  }
  loader.append(progress);
  this.data=await fetch(this.host).then(r=>r.json()).catch(e=>error);
  if(this.data.error){
    document.body.innerHTML='Error: Failed to fetch data.';
    return;
  }
  window.onpopstate=e=>{
    this.route();
  };
  this.route();
};
/* route */
this.route=async function(){
  document.body.innerHTML='';
  let path=location.hash.substr(1),
  pid=path.match(/^post\/(\d+)$/),
  data=pid?this.data.find(v=>v.id==pid[1]):null,
  options={
    weekday:'long',
    year:'numeric',
    month:'long',
    day:'numeric',
    hour:'numeric',
    minute:'numeric',
  };
  if(data){
    let h1=document.createElement('h1'),
    time=document.createElement('div'),
    content=document.createElement('div'),
    picture=document.createElement('div'),
    back=document.createElement('button'),
    date=new Date(data.date+' '+data.time),
    main=document.createElement('div');
    h1.innerHTML=data.title;
    content.innerHTML=this.replacement(data.content);
    picture.style.backgroundImage='url("'+data.picture+'")';
    time.innerHTML='Authored by '+data.author+' on '+date.toLocaleDateString('en-US',options);
    back.innerHTML='Back';
    main.classList.add('main');
    time.classList.add('time');
    picture.classList.add('picture');
    content.classList.add('content');
    back.classList.add('button');
    main.append(h1);
    main.append(time);
    main.append(picture);
    main.append(content);
    main.append(back);
    document.body.append(main);
    back.onclick=function(){
      history.go(-1);
    };
    this.locodeDetect();
    return;
  }
  if(path!=''){
    document.body.innerHTML='Error: Invalid request.';
    return;
  }
  let grid=document.createElement('div'),
  tagline=document.createElement('h2'),
  i=this.data.length;
  tagline.innerHTML='The sly eagle doesn\'t kill at whim';
  tagline.classList.add('tagline');
  grid.classList.add('grid');
  document.body.append(tagline);
  document.body.append(grid);
  while(i--){
    let post=this.data[i],
    each=document.createElement('div'),
    time=document.createElement('div'),
    date=new Date(post.date+' '+post.time),
    link=document.createElement('a');
    if(date.getTime()>Date.now()){continue;}
    link.href='#post/'+post.id;
    link.innerHTML=post.title;
    time.innerHTML=date.toLocaleDateString('en-US',options);
    each.classList.add('each');
    time.classList.add('time');
    each.style.backgroundImage='url("'+post.picture+'")';
    each.append(link);
    each.append(time);
    grid.append(each);
    each.dataset.id=post.id;
    each.onclick=function(){
      location.assign('#post/'+this.dataset.id);
    };
  }
};
/* replacement */
this.replacement=function(text){
  return text;
};
/* from locode js */
this.locodeDetect=function(){
  let sel=document.querySelectorAll('code.language-js'),
  i=sel.length;
  if(i<1){return;}
  while(i--){
    let selk=sel[i],
    id='locode-'+Math.ceil(Date.now()*Math.random()),
    parent=selk.parentNode,
    elk=document.createElement('div'),
    loc=this.locodeJS(selk.textContent);
    elk.classList.add('locode-section');
    elk.id=id;
    elk.innerHTML=loc;
    parent.replaceWith(elk);
  }
};
/* from locode js */
this.locodeJS=function(str){
  let html=str,
  ps='(\'[^\']*(\\\\\'[^\']*)+\'|\'[^\']*\'|"[^"]*(\\\\"[^"]*)+"|"[^"]*")',
  pf='((\\.)\?[a-z_][a-z0-9_]+)',
  pv='([a-z_][a-z0-9_]*(\\.))',
  pc='(\\/\\*([^\\*]*[^\\/]*)\\*\\/|\\/\\/[^\\r\\n]*\\r\\n)',
  reg=new RegExp('('+pc+'|'+ps+'|'+pf+'|'+pv+')','ig');
  return html.replace(reg,function(m){
    if(m.match(new RegExp(pc,'ig'))){
      return m.replace(new RegExp(pc,'ig'),function(m){
        return '<span class="locode-comment">'+m+'</span>';
      });
    }else if(m.match(new RegExp(ps,'ig'))){
      return m.replace(new RegExp(ps,'ig'),function(m){
        return '<span class="locode-string">'+m+'</span>';
      });
    }else if(m.match(new RegExp(pv,'ig'))){
      return m.replace(new RegExp(pv,'ig'),function(m){
        return '<span class="locode-variable">'+m+'</span>';
      });
    }else if(m.match(new RegExp(pf,'ig'))){
      let k=['async','await','break','case','catch','class','const','continue','debugger','default','delete','do','else','enum','export','extends','false','finally','for','function','if','implements','import','in','instanceof','interface','let','new','null','package','private','protected','public','return','super','switch','static','this','throw','try','true','typeof','var','void','while','with','yield',
      ],
      f=["close","stop","focus","blur","open","alert","confirm",
        "prompt","print","postMessage","captureEvents",
        "releaseEvents","getSelection","getComputedStyle",
        "matchMedia","moveTo","moveBy","resizeTo","resizeBy",
        "scroll","scrollTo","scrollBy","requestAnimationFrame",
        "cancelAnimationFrame","getDefaultComputedStyle",
        "scrollByLines","scrollByPages","sizeToContent",
        "updateCommands","find","dump","setResizable",
        "requestIdleCallback","cancelIdleCallback","btoa","atob",
        "setTimeout","clearTimeout","setInterval","clearInterval",
        "queueMicrotask","createImageBitmap","fetch",
        "addEventListener","removeEventListener",
        "dispatchEvent","require","__dirname",
      ];
      return m.replace(new RegExp(pf,'ig'),function(m){
        if(k.indexOf(m)>=0){
          return '<span class="locode-keyword">'+m+'</span>';
        }else if(m.substr(0,1)=='.'||f.indexOf(m)>=0){
          return '<span class="locode-function">'+m+'</span>';
        }else{return m;}
      });
    }else{return m;}
  });
};
/* inline style */
this.style=function(){
  return `
*,*:before,*:after{}
html{--size-factor:(0.00188323 * 100vw);font-size:calc(16 * var(--size-factor));-webkit-overscroll-behavior:none;overscroll-behavior:none;-webkit-box-sizing:border-box;-moz-box-sizing:border-box;-o-box-sizing:border-box;box-sizing:border-box;}
body{margin:0rem auto;padding:0rem;}
a{text-decoration:none;outline:none;color:#37b;}
pre{white-space:pre-wrap;font-size:0.8rem;}
.grid{display:grid;gap:0.5rem;grid-template-columns:repeat(3, 1fr);grid-auto-rows:calc(100vw / 4);margin:0rem;padding:1rem;}
.each{margin:0rem;padding:0.5rem;border:0.01rem solid #ccc;overflow:hidden;background-size:cover;background-position:center;box-shadow:inset 0rem 5rem 5rem rgba(0, 0, 0, 0.5);border-radius:0.5rem;}
.each a{font-size:1.2rem;}
.each *{-webkit-text-stroke:0.3rem rgba(255,255,255,0.9);paint-order:stroke fill;}
.main{padding:1rem;}
.picture{width:31rem;height:12rem;margin:0.5rem auto;display:block;background-size:cover;background-position:center;}
.time{color:#555;margin:0.5rem 0rem;font-size:0.8rem;}
.content{white-space:pre-wrap;margin:0.5rem 0rem 1rem;}
.content pre{background-color:#eed;padding:0.5rem;}
.button{font-size:1rem;}
.loader{display:flex;justify-content:center;align-items:center;height:100vh;position:relative;}
.loader progress{position:absolute;margin-top:5rem;}
.loader span{animation:bounce 1s infinite;animation-delay:calc(var(--char-index) * 0.05s);color:#15b;}
@keyframes bounce{0%{font-size:2rem;opacity:0.3;}100%{font-size:3rem;opacity:1;}}
.tagline{padding:0rem;margin:1rem 0rem 0rem;text-align:center;font-style:italic;color:#555;}
`;
};
/* locode style */
this.locodeStyle=function(){
  return `
/* locode.css */
.locode-section{
  display:block;
  position:relative;
  padding:0.5rem;
  margin:0rem;
  overflow:auto;
  background-color:#2b2b2b;
  color:#ccc;
  font-family:consolas, monospace;
  font-size:0.8rem;
  white-space:pre;
  border:0.01 dotted #333;
}
.locode-section span,
.locode-section a{
  font-family:consolas, monospace;
  font-size:0.8rem;
  font-weight:normal;
  font-style:normal;
}
.locode-keyword{
  color:#7b3;
  font-weight:bold;
}
.locode-comment{
  color:#777;
  font-style:italic;
}
.locode-variable{
  color:#59d;
  font-weight:bold;
}
.locode-statement{
  color:#b37;
  font-weight:bold;
}
.locode-string{
  color:#fb1;
}
.locode-param{
  color:#7b3;
}
.locode-function{
  color:#dd3;
}
.locode-htmltag{
  color:#37b;
}
`;
};
}

