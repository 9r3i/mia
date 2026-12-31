if(typeof window==='undefined'){
  window=globalThis;
}
/* error message -- for development only */
window.addEventListener('error',function(e){
  let errorText=[
    e.message,
    'URL: ' + e.filename,
    'Line: ' + e.lineno + ', Column: ' + e.colno,
    'Stack: ' + (e.error && e.error.stack || '(no stack trace)')
  ].join('\n');
  alert(errorText);
  console.error(errorText);
});//*/
/* GLOBALS VARIABLES */
/* upper-case GLOBALS for global variables */
const GLOBALS={
  host:'http://127.0.0.1:9301/', // host of mia server (mia host)
  // host:'https://9r3i.github.io/mia/public/', // --> 1
  // host:'https://raw.githubusercontent.com/9r3i/mia/master/public/',
  // host:'https://rawfo.vercel.app/9r3i/mia/master/public/',
  welcome:3, // post id for welcome page
  fakeloader:false, // using fake loader in every start
  haltstart:false, // do halt at start
  /* blog elements */
  main:null,
  title:null,
  path:null,
  nav:null,
  content:null,
  footer:null,
  apps:[
    'start',
    'hblog',
    'rblog',
    'fblog',
    'mblog',
    'chat',
    'quiz',
    'monitoring',
    'gaino',
    'force',
    'tree',
    'silsilah',
    'firebase',
    'test',
    'test2',
    'test3',
    'test4',
    'space',
    'blog',
    'mapp',
    'worker',
    'sse',
    'blogapp',
    'blogapp0',
    'explorer',
    'mho',
  ],
  loaded:{},
  loadedTotal:0,
  unloaded:[],
  unloadedText:'',
  space:[],
};
/* anonymous async function */
(async function(){
  metaContent();
  /* get index.js tag */
  let iname='index.js',
  itag=document.getElementById(iname),
  isrc=itag?itag.src:iname;
  iurl=new URL(isrc.match(/^http/)?isrc:location.href);
  /* get hostname setup hosts */
  let ptrn=/^localhost|127\.0\.0\.1$/,
  isLocal=ptrn.test(iurl.hostname),
  theHost=[iurl.hostname,iurl.port].join(':'),
  hosts=[
    iurl.protocol+'//'+theHost+'/', // --> 0
    'https://9r3i.github.io/mia/public/', // --> 1
    'https://raw.githubusercontent.com/9r3i/mia/master/public/', // --> 2
    'https://rawfo.vercel.app/9r3i/mia/master/public/', // --> 3
  ],
  host=hosts[isLocal?0:1],
  fhost=host+'files/';
  /* setup GLOBALS host as well */
  GLOBALS.host=hosts[isLocal?0:1];
  /* execute the boot script */
  let bname='boot.js',
  bhost=fhost+'js/boot.js',
  btag=document.createElement('script'),
  bscript=await fetch(bhost).then(r=>r.text());
  if(!bscript||!bscript.match(/function\sboot/)){
    alert('Error: Failed to load boot.js');
    return;
  }
  btag.id=bname;
  btag.textContent=bscript;
  document.head.append(btag);
  /* setup app name */
  let search=location.search.substr(1).split('&'),
  match=search[0].match(/^app=([a-z0-9]+)$/),
  appname=match?match[1]:'start';
  if(itag&&itag.dataset.app){
    appname=itag.dataset.app;
  }
  setTitle(appname);
  /* initialize boot and files */
  let app=new boot(fhost),
  {files,starter,icon}=fileContent(appname),
  logo=fhost+icon,
  {progress,span}=splashContent(logo);
  /* load files */
  app.interval=2;
  let loaded=await app.bulk(files,async e=>{
    if(!progress||!span){return;}
    if(e.total&&e.total>0){
      progress.setAttribute('max',e.total);
      progress.setAttribute('value',e.loaded);
      span.innerText=Math.floor(e.loaded/e.total*100)
        +'% Loading...';
    }else{
      span.innerText=Math.floor(e.loaded/1024)+'KB - Loading...';
    }
  },true),
  success=0,
  failed=0,
  unloaded=[];
  for(let path in loaded){
    GLOBALS.loaded[path]=loaded[path]!=false;
    if(loaded[path]!==false){
      success++;
    }else{
      failed++;
      unloaded.push(path);
    }
  }
  GLOBALS.loadedTotal=success;
  span.innerText='Completed ('+success+'/'
    +Object.keys(loaded).length+') --> Processing...';
  /* failed info */
  if(failed>0){
    let text='Some files are not loaded: \n* '
      +unloaded.join('\n* ');
    document.body.innerHTML='<pre>'+text+'</pre>';
    GLOBALS.unloaded=unloaded;
    GLOBALS.unloadedText=text;
    return;
  }
  /* starter */
  if(!true){return;}
  if(starter){
    /* check if ready */
    let ready=await onFunctionReady(starter.name);
    if(!ready){
      let text='the app is not ready yet: "'+starter.name+'"';
      document.body.innerHTML='<pre>'+text+'</pre>';
      return;
    }
    if(starter.type=='class'){
      let obj=new window[starter.name](
        starter.hasOwnProperty('param')?starter.param:null,
        starter.hasOwnProperty('param2')?starter.param2:null,
        starter.hasOwnProperty('param3')?starter.param3:null,
        starter.hasOwnProperty('param4')?starter.param4:null,
        starter.hasOwnProperty('param5')?starter.param5:null,
      );
      if(starter.init){
        return obj[starter.init](
          starter.hasOwnProperty('iparam')?starter.iparam:null,
          starter.hasOwnProperty('iparam2')?starter.iparam2:null,
          starter.hasOwnProperty('iparam3')?starter.iparam3:null,
          starter.hasOwnProperty('iparam4')?starter.iparam4:null,
          starter.hasOwnProperty('iparam5')?starter.iparam5:null,
        );
      }
      return obj;
    }
    if(starter.type=='function'){
      return window[starter.name](
        starter.hasOwnProperty('param')?starter.param:null,
        starter.hasOwnProperty('param2')?starter.param2:null,
        starter.hasOwnProperty('param3')?starter.param3:null,
        starter.hasOwnProperty('param4')?starter.param4:null,
        starter.hasOwnProperty('param5')?starter.param5:null,
      );
    }
    if(starter.type=='eval'){
      return eval(starter.param);
    }
  }
  /* ... */
})();
/* onFunctionReady */
function onFunctionReady(fn){
  return new Promise(resolve=>{
    return onFunctionReadyCB(fn,resolve);
  });
}
/* onFunctionReadyCB */
function onFunctionReadyCB(fn,cb,i=0){
  cb=typeof cb==='function'?cb:function(){};
  return setTimeout(e=>{
    if((window.hasOwnProperty(fn)
      &&typeof window[fn]==='function')
      ||classExist(fn)){
      return cb(true);
    }else if(i>1000){
      return cb(false);
    }return onFunctionReadyCB(fn,cb,i+1);
  },1);
}
/* class exist */
function classExist(cname){
  try{
    return typeof new Function(`return ${cname}`)() === "function";
  }catch{
    return false;
  }
}
/* file content, logo and starter */
function fileContent(appname='start'){
  let libs={
    space:[
      'css/consola.css',
      'css/segoeuil.css',
      'css/firasans.css',
      'css/neuropol.css',
      'css/views.font.css',
      'css/menu-header.bg.css',
      'css/fontawesome-webfont.css',
      'css/chat.bg.css',
      'css/mia.css',
      'css/space.css',
      'css/fontawesome.min.css',
      'js/firebase.module.js',
      'js/mia.js',
      'js/binar.js',
      'js/space.login.js',
      'js/space.loader.js',
      'js/space.profile.js',
      'js/space.user.js',
      'js/space.zurmia.js',
      'js/space.blog.js',
      'js/space.account.js',
      'js/space.js',
    ],
    mapp:[
      'css/robotolight.css',
      'css/app.css',
      'js/firebase.module.js',
      'js/appui.js',
      'js/app.start.js',
    ],
    start:[
      'css/consola.css',
      'css/segoeuil.css',
      'css/firasans.css',
      'css/chat.bg.css',
      'css/mia.css',
      'css/start.css',
      'js/start.module.js',
      'js/mia.js',
      'js/binar.js',
      'js/start.js',
    ],
    chat:[
      'css/consola.css',
      'css/segoeuil.css',
      'css/mia.css',
      'css/chat.css',
      'css/chat.bg.css',
      'js/binar.js',
      'js/mia.js',
      'js/chat.module.js',
    ],
    rblog:[
      'css/rblog.css',
      'js/rblog.js',
    ],
    mblog:[
      'css/consola.css',
      'css/segoeuil.css',
      'css/mia.css',
      'css/mblog.css',
      'css/atom-one-light.css',
      'js/mia.js',
      'js/parser.js',
      'js/boot.js',
      'js/idb.js',
      'js/highlight.min.js',
      'js/mblog.js',
    ],
    quiz:[
      'css/consola.css',
      'css/segoeuil.css',
      'css/mia.css',
      'css/quiz.css',
      'js/mia.js',
      'js/idb.js',
      'js/quiz.js',
    ],
    hblog:[
      'js/hblog.js',
    ],
    monitoring:[
      'css/monitoring.css',
      'js/monitoring.js',
    ],
    fblog:[
      'css/consola.css',
      'css/segoeuil.css',
      'css/firasans.css',
      'css/mia.css',
      'css/fblog.css',
      'css/tiny.slider.min.css',
      'js/mia.js',
      'js/tiny.slider.min.js',
      'js/fblog.module.js',
      'js/fblog.js',
    ],
    tree:[
      'css/fonts.tree.css',
      'css/tree.css',
      'js/tree.js',
    ],
    silsilah:[
      'css/consola.css',
      'css/segoeuil.css',
      'css/firasans.css',
      'css/mia.css',
      'css/start.css',
      'css/fonts.tree.css',
      'css/tree.css',
      'css/silsilah.css',
      'js/silsilah.module.js',
      'js/mia.js',
      'js/tree.js',
      'js/silsilah.js',
    ],
    firebase:[
      'js/firebase.module.js',
      'js/firebase.test.js',
    ],
    blog:[
      'js/blog.js',
    ],
    test:[
      'js/test.js',
    ],
    test2:[
      'css/xp-loader.css',
      'js/xp-loader.js',
    ],
    test3:[
      'css/bubble.css',
      'js/bubble.js',
    ],
    test4:[
      'js/test4.js',
    ],
    worker:[
      'js/worker.test.js',
    ],
    sse:[
      'js/sse.js',
    ],
    blogapp:[
      'css/blog.app.css',
      'js/blog.app.js',
    ],
    blogapp0:[
      'css/blog.app.0.css',
      'css/atom-one-dark.css',
      'js/highlight.min.js',
      'js/blog.app.0.js',
    ],
    explorer:[
      'css/consola.css',
      'css/segoeuil.css',
      'css/explorer.css',
      'css/fontawesome-webfont.css',
      'css/fontawesome.min.css',
      'js/header-1.5.1.min.js',
      'js/events-1.0.0.min.js',
      'js/rcd-1.0.0.min.js',
      'js/gload.js',
      'js/explorer.js',
    ],
    mho:[
      'js/mho.js',
    ],
  },
  starts={
    mblog:{
      type:'class',
      name:'mblog',
      param:null,
      init:null,
    },
    quiz:{
      type:'class',
      name:'quiz',
      param:null,
      init:null,
    },
    monitoring:{
      type:'function',
      name:'init',
      param:null,
    },
    gaino:{
      type:'function',
      name:'openURL',
      param:'https://relfo.vercel.app/9r3i/gaino.js/1.3.1/',
      param2:'_blank',
    },
    force:{
      type:'function',
      name:'openURL',
      param:'https://relfo.vercel.app/9r3i/force/1.5.0/',
      param2:'_blank',
    },
    tree:{
      type:'class',
      name:'tree',
      param:'https://silsilah200-default-rtdb.asia-southeast1.firebasedatabase.app/silsilah/',
      param2:{closer:true},
      init:'test',
      iparam:null,
    },
    space:{
      type:'class',
      name:'Space',
      param:null,
      init:'init',
      iparam:null,
    },
    blog:{
      type:'class',
      name:'blog',
      param:null,
      init:'init',
      iparam:null,
    },
    start:{
      type:'function',
      name:'start',
      param:null,
    },
    mapp:{
      type:'class',
      name:'AppStart',
      param:null,
      init:'init',
    },
    blogapp0:{
      type:'function',
      name:'blogInit',
      param:'https://loginspacex-default-rtdb.asia-southeast1.firebasedatabase.app/public/posts.json',
    },
    fblog:{
      type:'function',
      name:'fblogStart',
      param:null,
    },
    explorer:{
      type:'function',
      name:'explorerInit',
      param:null,
    },
  },
  logos={
    fblog:'image/cleanjelly.png',
    silsilah:'image/silsilah.png',
    chat:'image/chat.png',
    quiz:'image/score-80.png',
    firebase:'image/firebase.png',
    space:'image/space.png',
  },
  icon=logos.hasOwnProperty(appname)
    ?logos[appname]:'image/blackapple.png',
  starter=starts.hasOwnProperty(appname)?starts[appname]:null,
  files=libs.hasOwnProperty(appname)?libs[appname]:[];
  return {files,appname,icon,starter};
}
/* open url */
function openURL(url,target='_self'){
  window.open(url,target);
}
/* replace url */
function replaceURL(url){
  window.location.replace(url);
}
/* assign url */
function assignURL(url){
  window.location.assign(url);
}
/* set title */
function setTitle(text){
  text=text?text:'init';
  let title=document.querySelector('title');
  if(!title){
    title=document.createElement('title');
    document.head.append(title);
  }
  title.innerText='9r3i\\mia\\app::'+text;
}
/* meta content */
function metaContent(){
  /* meta viewport */
  let meta=document.createElement('meta');
  meta.name='viewport';
  meta.content='width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no';
  document.head.append(meta);
  /* meta content type */
  let meta2=document.createElement('meta');
  meta2.setAttribute('http-equiv','content-type');
  meta2.content='text/html;charset=utf-8';
  document.head.append(meta2);
  /* meta user agent compatiblity */
  let meta3=document.createElement('meta');
  meta3.setAttribute('http-equiv','X-UA-Compatible');
  meta3.content='IE=edge,chrome=1';
  document.head.append(meta3);
  /* html data-size, lang and direction */
  document.documentElement.dataset.size=22;
  document.documentElement.lang='en-US';
  document.documentElement.dir='ltr';
  /* set title */
  setTitle();
}
/* parse object to json string -- standalone */
function likeJSON(obj,limit,space,pad){
  let rtext='';  
  space=space?parseInt(space,0xa):0x0;
  limit=limit?parseInt(limit,0xa):0x1;
  pad=pad?parseInt(pad,0xa):0x2;
  if((typeof obj==='object'&&obj!==null)
    ||Array.isArray(obj)){
    let start=Array.isArray(obj)?'[':'{',
        end=Array.isArray(obj)?']':'}';
    if(space==0x0){
      rtext+=(' ').repeat(pad*space)+''+start+'\r\n';
    }
    let len=0,counter=0;
    for(let i in obj){
      if(obj.hasOwnProperty(i)){len++;}
    }
    for(let i in obj){
      counter++;
      let comma=counter<len?',':'',e=obj[i],espace=space+2;
      if((typeof e==='object'&&e!==null)
        ||Array.isArray(e)){
        let estart=Array.isArray(e)?'[':'{',
            eend=Array.isArray(e)?']':'}',
            k=start==='{'?'"'+i+'": ':'';
        rtext+=(' ').repeat(pad*espace)+''+k+estart+'\r\n';
        if((espace/2)<limit){
          rtext+=likeJSON(e,limit,espace,pad);
        }else{
          rtext+=(' ').repeat(pad*(espace+2))
            +'[***LIMITED:'+limit+'***]\r\n';
        }
        rtext+=(' ').repeat(pad*espace)+''+eend+comma+'\r\n';
      }else if(typeof e==='string'||typeof e==='number'){
        let k=typeof e==='number'?e.toString():JSON.stringify(e);
        i=start==='{'?'"'+i+'": ':'';
        rtext+=(' ').repeat(pad*espace)+''+i+k+comma+'\r\n';
      }else if(typeof e==='boolean'){
        let k=e===true?'true':'false';
        i=start==='{'?'"'+i+'": ':'';
        rtext+=(' ').repeat(pad*espace)+''+i+k+comma+'\r\n';
      }else if(e===null){
        i=start==='{'?'"'+i+'": ':'';
        rtext+=(' ').repeat(pad*espace)+''+i+'null'+comma+'\r\n';
      }else{
        let k='"['+(typeof e)+']"';
        i=start==='{'?'"'+i+'" : ':'';
        rtext+=(' ').repeat(pad*espace)+''+i+k+comma+'\r\n';
      }
    }
    if(space==0){
      rtext+=(' ').repeat(pad*space)+''+end+'\r\n';
    }
  }else if(typeof obj==='string'){
    rtext+=(' ').repeat(pad*space)+'"'+obj+'"\r\n';
  }else if(typeof obj==='number'){
    rtext+=(' ').repeat(pad*space)+''+obj.toString()+'\r\n';
  }else if(typeof obj==='boolean'){
    rtext+=(' ').repeat(pad*space)+''+(obj===true
      ?'true':'false')+'\r\n';
  }else if(obj===null){
    rtext+=(' ').repeat(pad*space)+'null\r\n';
  }else{
    rtext+=(' ').repeat(pad*space)+'"['+(typeof obj)+']"\r\n';
  }return rtext;
};
/* splash content */
function splashContent(logo){
  /* splash */
  let css=splashContentCSS(),
  splash=document.createElement('div'),
  progressBar=document.createElement('div'),
  progress=document.createElement('div'),
  span=document.createElement('span'),
  style=document.createElement('style'),
  img=new Image;
  document.body.innerHTML='';
  document.body.append(style);
  document.body.append(splash);
  splash.append(span);
  splash.append(progressBar);
  progressBar.append(progress);
  style.textContent=css;
  splash.classList.add('splash');
  progress.classList.add('progress');
  progressBar.classList.add('progress-bar');
  /* get logo */
  img.src=logo;
  img.onload=function(){
    if(splash&&span){
      splash.insertBefore(this,span);
    }
  };
  return {splash,progress,span,img};
}
/* splash content css */
function splashContentCSS(){
  return `
html{
  -webkit-overscroll-behavior:none;
  overscroll-behavior:none;
}
body{margin:0rem;}
/* splash */
.splash{
  display:flex;
  align-items:center;
  justify-content:center;
  min-height:100vh;
  min-width:100vw;
  top:0rem;
  bottom:0rem;
  left:0rem;
  right:0rem;
  margin:0rem;
  padding:0rem;
  font-family:system-ui;
  background-color:#fff;
  background:linear-gradient(#fff 0%,#fb7 100%);
  transition:all 0.3s ease 0s;
}
.splash img{
  width:5rem;
  height:5rem;
  position:absolute;
  margin-top:-8rem;
  filter:drop-shadow(0.2rem 0.1rem 0.1rem #333);
}
.splash span{
  position:absolute;
  margin:-2rem 0rem 0rem;
  font-size:0.75rem;
  color:#333 !important;
  animation:fade 2.3s infinite 0s;
  transition:all 0.3s ease 0s;
}
@keyframes fade{
  0%{opacity:1;padding-left:0rem;font-size:0.7rem;color:#333;}
  50%{opacity:0.3;padding-left:0.2rem;font-size:0.75rem;color:#b73;}
  100%{opacity:1;padding-left:0rem;font-size:0.7rem;color:#333;}
}
/* progress */
.progress-bar{
  --color:#333; /* the progress color */
  --background: lightgrey; /* the background color */
  -webkit-appearance:none;
  -moz-appearance:none;
  appearance:none;
  border:none;
  width:12.5rem;
  height:0.5rem;
  margin:0rem 0.625rem;
  border-radius:10em;
  background:var(--background);
  overflow:hidden;
}
.progress-bar .progress{
  border-radius:10em;
  background:var(--color);
  width:0%;
  height:0.5rem;
}
.progress-bar .progress:not([value]){
  width:12%;
  animation:listening 1.7s infinite 0s;
}
.progress-bar .progress[value]{
  width:calc(attr(value number,0) / attr(max number,100) * 12.5rem);
}
@keyframes listening{
  0%{margin-left:-10%;}
  50%{margin-left:98%;}
  100%{margin-left:-10%;}
}
  `;
}

`
<!DOCTYPE html><html lang="en-US" dir="ltr" data-size="22"><head>
  <meta http-equiv="content-type" content="text/html;charset=utf-8" />
  <meta http-equiv="X-UA-Compatible" content="IE=edge,chrome=1" />
  <meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no" />
  <script src="index.js" id="index.js" data-app="start"></script>
</head><body>
</body></html>

or

<script src="https://9r3i.github.io/mia/public/index.js" id="index.js" data-app="start"></script>
`;


