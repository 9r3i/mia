/* space.js */
const FBUSER={
  uid:null,
  email:null,
  emailVerified:null,
  displayName:null,
  photoURL:null,
};
/* space as class
 * started at november 27th 2026
 */
function Space(){
/* set to true before compile to appbase */
this.production=false;
/* the version code */
Object.defineProperty(this,'versionCode',{
  value:100,
  writable:false,
  configurable:false,
});
/* the version */
Object.defineProperty(this,'version',{
  value:this.versionCode.toString().split('').join('.'),
  writable:false,
  configurable:false,
});
/* space environment */
this.title='__space';
this.listening=false;
/* scope */
this.scopes=['profile','user','account','zurmia','blog'];
/* path */
this.path=function(){
  return location.hash.substr(1).split('?')[0];
};
/* callback */
this.callback=async function(query,app,env){
  document.body.innerHTML='';
  if(!env.listening){
    env.listening=true;
    app.contentLoader();
    return;
  }
  if(FBUSER.uid){
    /* loader page */
    let loader=new SpaceLoader(query,app,env);
    return await loader.init();
  }else{
    /* login page */
    let login=new SpaceLogin(query,app,env);
    return await login.init();
  }
};
/* listener */
this.listener=async function(){
  this.app.db.userinfo(async user=>{
    if(!this.listening){
      this.listening=true;
    }
    let url=location.hash.substr(1),
    parse=this.app.parseURL(url),
    query=parse.query;
    document.body.innerHTML='';
    if(user){
      FBUSER.uid=user.uid;
      FBUSER.email=user.email;
      FBUSER.displayName=user.displayName;
      FBUSER.photoURL=user.photoURL;
      FBUSER.emailVerified=user.emailVerified;
      /* loader page */
      let loader=new SpaceLoader(query,this.app,this);
      return await loader.init();
    }else{
      FBUSER.uid=null;
      FBUSER.email=null;
      FBUSER.displayName=null;
      FBUSER.photoURL=null;
      FBUSER.emailVerified=null;
      /* login page */
      let login=new SpaceLogin(query,this.app,this);
      return await login.init();
    }
  });
};
/* app.go with path undergo */
this.go=function(path=[],query={}){
  path=Array.isArray(path)?path:[];
  query=typeof query==='object'&&query!==null?query:{};
  path=path.map(v=>encodeURIComponent(v));
  let urlQuery=this.app.buildQuery(query),
  urlPath=path.join('/');
  this.app.routes.push([
    urlPath,
    this.title+'\\'+path[0],
    this.callback,
    this,
  ]);
  return this.app.go(urlPath+(urlQuery?'?'+urlQuery:''));
};
/* initialize */
this.init=async function(){
  /* check if everyting is ready */
  let ready=await this.onFunctionReady('Firebase');
  if(!ready){
    document.body.innerHTML='error --> '+(typeof Firebase);
    return;
  }
  /* inject the mia app to this object */
  this.app=new mia(GLOBALS.host);
  /* wildcard for login with google */
  let search=location.search.substr(1),
  searchQuery=this.app.parseQuery(search);
  if(searchQuery.hasOwnProperty('loginWithGoogle')
    &&FBUSER.uid===null){
    let fb=new Firebase(this.fbsecret()),
    span=document.querySelector('span');
    if(span){span.innerText='Waiting...';}
    fb.userinfo(async user=>{
      if(user){
        delete searchQuery.loginWithGoogle;
        location.replace('?'+this.app.buildQuery(searchQuery));
      }
    });
    await fb.loginGoogle(r=>{
      delete searchQuery.loginWithGoogle;
      location.replace('?'+this.app.buildQuery(searchQuery));
    },e=>{
      let res=JSON.stringify(e,null,4),
      pre=this.app.element('pre').content(res);
      document.body.innerHTML='';
      document.body.append(pre);
    });
    return;
  }
  /* push the pages */
  let scopes=this.scopes.map(v=>v+'/dashboard'),
  globalSpace=GLOBALS.space||[],
  paths=['',...this.scopes,...scopes,...globalSpace];
  for(let path of paths){
    this.app.routes.push([
      path,
      this.title+(path?'\\'+path.replace('/','\\'):''),
      this.callback,
      this,
    ]);
  }
  /* prepare boot loader */
  this.app.boot=new boot(this.app.host);
  /* prepare database firebase */
  this.app.db=new Firebase(this.fbsecret());
  /* start listening */
  this.listener();
  /* start the mia router */
  return this.app.init();
};
/* external page */
this.externalPage=function(url,title='Untitled'){
  let id='website-frame',
  loader=this.app.loader,
  isWebsite=true,
  frame=document.querySelector('#'+id),
  fc=document.querySelector('#'+id+'-close'),
  fh=document.querySelector('#'+id+'-head');
  if(frame){frame.remove(frame);}
  if(fh){fh.remove(fh);}
  if(fc){fc.remove(fc);}
  if(typeof url!=='string'){
    frame=document.createElement('div');
    isWebsite=false;
  }else{
    let load=loader();
    frame=document.createElement('iframe');
    frame.src=url;
    frame.onload=function(){
      load.remove();
    };
    frame.onerror=function(){
      load.remove();
    };
  }
  frame.id=id;
  frame.classList.add(id);
  document.body.append(frame);
  fh=document.createElement('div');
  fh.classList.add(id+'-head');
  fh.id=id+'-head';
  fh.dataset.title=title;
  document.body.append(fh);
  fc=document.createElement('div');
  fc.classList.add(id+'-close');
  fc.id=id+'-close';
  fc.title='Close';
  document.body.append(fc);
  if(!document.body.classList.contains('dont-scroll')){
    document.body.classList.add('dont-scroll');
  }
  let dt=document.querySelector('title');
  if(dt){
    let baseTitle=dt.innerText;
    fc.dataset.title=baseTitle;
    dt.innerText=title;
  }
  fc.content=frame;
  fc.header=fh;
  fc.docTitle=dt;
  fc.dataset.isWebsite=isWebsite?'true':'false';
  fc.dataset.url=isWebsite?url:'';
  fc.onclick=function(e){
    document.body.classList.remove('dont-scroll');
    this.docTitle.innerText=this.dataset.title;
    this.content.remove();
    this.header.remove();
    this.remove();
  };
  fc.close=fc.click;
  return fc;
};
/* upload direct */
this.uploadDirect=async function(file){
  let imageData=await this.app.reader(file);
  imageData=imageData.replace(/^data:image\/\w+;base64,/,'');
  let apikey='f03253cc7545c473174bb996f67fdcad',
  url='https://api.imgbb.com/1/upload?key='+apikey,
  fdata=new FormData;
  fdata.append('image',imageData);
  let res=await fetch(url,{
    method:'POST',
    body:fdata,
  }).then(r=>r.json()).catch(e=>false);
  if(res&&res.success){
    return res.data.url
      .replace(/\/i\.ibb\.co\//,'/i.ibb.co.com/');
  }else{
    return false;
  }
}
/* upload */
this.upload=function(file,esize=200){
  return new Promise(resolve=>{
    let imgx=new Image;
    imgx.onload=async function(){
      let ratio=imgx.width>imgx.height
               ?imgx.height/imgx.width
               :imgx.width/imgx.height,
          iw=imgx.width>imgx.height?ratio*imgx.width:imgx.width,
          ih=imgx.height>imgx.width?ratio*imgx.height:imgx.height,
          sx=imgx.width>imgx.height
            ?(imgx.width-imgx.height)/2:0,
          sy=imgx.height>imgx.width
            ?(imgx.height-imgx.width)/2:0;
      let canvas=document.createElement('canvas'),
      content=document.createElement('div');
      content.append(canvas);
      canvas.width=esize;
      canvas.height=esize;
      ctx=canvas.getContext('2d');
      ctx.drawImage(imgx,sx,sy,iw,ih,0,0,esize,esize);
      let base64ImageData=canvas.toDataURL(),
      apikey='f03253cc7545c473174bb996f67fdcad',
      url='https://api.imgbb.com/1/upload?key='+apikey,
      imageData=base64ImageData
        .replace('data:image/png;base64,',''),
      fdata=new FormData;
      fdata.append('image',imageData);
      let res=await fetch(url,{
        method:'POST',
        body:fdata,
      }).then(r=>r.json()).catch(e=>false);
      canvas.remove();
      if(res.success){
        let url=res.data.url
          .replace(/\/i\.ibb\.co\//,'/i.ibb.co.com/');
        return resolve(url,content);
      }else{
        return resolve(false,content);
      }
    };
    imgx.src=URL.createObjectURL(file);
  });
}
/* pre */
this.pre=function(){
  let pre=this.app.pre.apply(this.app,arguments);
  pre.style.fontSize='0.6rem';
  pre.style.border='0.01rem solid #ccc';
  pre.style.borderLeft='0.3rem solid #fd5';
  pre.style.padding='0.3rem';
  return pre;
};
/* onFunctionReady */
this.onFunctionReady=function(fn){
  return new Promise(resolve=>{
    return this.onFunctionReadyCB(fn,resolve);
  });
};
/* onFunctionReadyCB */
this.onFunctionReadyCB=function(fn,cb,i=0){
  cb=typeof cb==='function'?cb:function(){};
  return setTimeout(e=>{
    if(window.hasOwnProperty(fn)
      &&typeof window[fn]==='function'){
      return cb(true);
    }else if(i>100){
      return cb(false);
    }return this.onFunctionReadyCB(fn,cb,i+1);
  },1);
};
/* fbsecret */
this.fbsecret=function(){
  return 'eyJhcGlLZXkiOiJBSXphU3lEVzFvdEQ5WDY0VzFyNWtZZFVqODdpWTYtNXpMTEgxN0EiLCJhdXRoRG9tYWluIjoibG9naW5zcGFjZXguZmlyZWJhc2VhcHAuY29tIiwiZGF0YWJhc2VVUkwiOiJodHRwczovL2xvZ2luc3BhY2V4LWRlZmF1bHQtcnRkYi5hc2lhLXNvdXRoZWFzdDEuZmlyZWJhc2VkYXRhYmFzZS5hcHAiLCJwcm9qZWN0SWQiOiJsb2dpbnNwYWNleCIsInN0b3JhZ2VCdWNrZXQiOiJsb2dpbnNwYWNleC5hcHBzcG90LmNvbSIsIm1lc3NhZ2luZ1NlbmRlcklkIjoiODU3OTI2NjE1NjM3IiwiYXBwSWQiOiIxOjg1NzkyNjYxNTYzNzp3ZWI6ZGZkY2RjODY0M2Y5MzQ1MThlY2FkYyIsIm1lYXN1cmVtZW50SWQiOiJHLUdSVlIxSEZLUkIifQ==';
};
};


