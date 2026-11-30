/* space.loader.js */
function SpaceLoader(_query,_app,_env){
const query=_query,
  app=_app,
  env=_env;
this.init=async function(){
  /* main, header, menu, body, content */
  let div=app.element,
    img=new Image,
    input=div('input',{'class':'file-upload',type:'file',accept:'image/*'}),
    photoWrap=div('div',{'class':'photo-wrap'},[img,input]),
    menuButton=div('div',{'class':'menu-button'},[div(),div(),div()]),
    menuHeader=div('div',{'class':'menu-header'},[photoWrap]),
    menu=div('div',{'class':'menu menu-hide'},[menuHeader]),
    header=div('header',{
      'class':'header',
      'data-text':env.title,
      'data-version':env.version,
    },[menuButton,menu]),
    title=div('div',{'class':'title'}),
    content=div('div',{'class':'content'}),
    bodyHeader=div('div',{'class':'body-header'}),
    bodyContent=div('div',{'class':'body-content'},[title,content]),
    bodyClear=div('div',{'style':'clear:both;'}),
    body=div('div',{'class':'body chat-bg'},[
      bodyHeader,bodyContent,bodyClear
    ]),
    main=div('main',{id:'main'},[header,body]).appendTo(document.body),
    viewport=div('div',{'class':'viewport-too-small'}).appendTo(document.body);
  /* menu button */
  menuButton.menu=menu;
  menuButton.clickOn(function(){
    let parent=this.menu.parentNode,
    shadow=div('div',{'class':'menu-shadow'}).appendTo(parent);
    shadow.menu=this.menu;
    this.menu.classList.remove('menu-hide');
    document.body.classList.add('dont-scroll');
    shadow.clickOn(function(){
      document.body.classList.remove('dont-scroll');
      this.menu.classList.add('menu-hide');
      this.remove();
    });
  });
  /* menu slide movable */
  this.menuMovable();
  /* menu header: user email */
  menuHeader.dataset.email=FBUSER.email;
  /* logout menu */
  let logoutMenu=this.addMenu('Logout','power-off',async function(){
    let yes=await app.confirm('Logout now?\n'+FBUSER.email);
    if(!yes){return;}
    await app.db.logout();
  },'#b33');
  /* menu header photo */
  img.src='files/image/nophoto.png';
  /* body header -- top left below logo */
  bodyHeader.text('Loader');
  /* ====================[ get user data ]==================== */
  let load=app.contentLoader(),
  defUser={
    profile:FBUSER,
    data:{created:Date.now()},
  },
  userPath='private/'+FBUSER.uid,
  user=await app.db.read(userPath),
  isAdmin=await app.db.read('access')||false;
  if(!user){
    let resData=await app.db.write(userPath+'/data',defUser.data),
    resProfile=await app.db.write(userPath+'/profile',defUser.profile);
    user=await app.db.read(userPath);
  }
  let scopes=user.scope||['profile'];
  env.user=user;
  load.remove();
  /* ====================[ end user data ]==================== */
  if(env.hasOwnProperty('isAdmin')){
    delete env.isAdmin;
  }
  Object.defineProperty(env,'isAdmin',{
    value:isAdmin,
    writable:false,
    configurable:true,
  });
  /* menu header photo and upload */
  img.src=user.profile.photoURL||'files/image/nophoto.png';
  input.on('change',async function(){
    let file=this.files[0],
      loading=app.loader(),
      res=await env.upload(file);
    if(res){
      user.profile.photoURL=res;
      let save=await app.db.write('private/'+FBUSER.uid+'/profile',user.profile);
      if(save){
        img.src=res;
      }
    }
    loading.remove();
  });
  /* body header -- top left below logo */
  let select=this.select,
  audioFileClose=app.host+'files/audio/tennis.mp3',
  audioFileOpen=app.host+'files/audio/xp-pop-up.mp3';
  bodyHeader.divisions=Object.values(scopes).sort();
  bodyHeader.dataset.division='loader';
  bodyHeader.dataset.open='0';
  bodyHeader.clickOn(async function(){
    if(this.dataset.open=='1'){return;}
    app.audioPlay(audioFileOpen);
    this.dataset.width=(this.offsetWidth)+'px';
    this.style.width=(this.offsetWidth)+'px';
    await app.sleep(100);
    this.dataset.open='1';
    this.style.width='200px';
    this.dataset.text=this.innerText;
    if(Object.keys(this.divisions).length<2){
      await app.sleep(500);
      this.style.width=this.dataset.width;
      this.dataset.open='0';
      await app.sleep(100);
      this.style.removeProperty('width');
      return;
    }
    let divisions={},
    dclass='select-options-'+this.divisions.length;
    for(let divis of this.divisions){
      divisions[divis]=divis.split(/[^a-z]+/i).map(v=>{
        if(v.length<1){return '';}
        return v[0].toUpperCase()+v.substr(1);
      }).join('');
    }
    let sel=select(divisions,this.dataset.division,'division');
    sel.opts.classList.add(dclass);
    this.innerHTML='';
    this.append(sel);
    sel.focus();
    sel.onblur=async e=>{
      app.audioPlay(audioFileClose);
      sel.close();
      await app.sleep(200);
      this.style.width=this.dataset.width;
      this.dataset.open='0';
      this.innerText=this.dataset.text;
      await app.sleep(100);
      this.style.removeProperty('width');
    };
    sel.onchange=function(){
      app.go(this.value);
    };
    await app.sleep(200);
    sel.open();
  });
  /* app section or division */
  let path=this.getPath(),
  section=path.section,
  sectionName=section.split(/[^a-z]+/i).map(v=>{
    return v[0].toUpperCase()+v.substr(1);
  }).join(''),
  sectionMethod=path.method.split(/[^a-z]+/i).map((v,k)=>{
    if(k==0){return v;}
    return v[0].toUpperCase()+v.substr(1);
  }).join(''),
  fname='Space'+sectionName;
  app.title(env.title+'\\'+section+'\\'+sectionMethod);
  if(!scopes.includes(section)){
    title.text('Page is not available.');
    content.text('Error: "'+sectionName+'" is out of scope.');
    return;
  }
  /* load section or divisio */
  let loader=app.contentLoader(),
  ready=await env.onFunctionReady(fname);
  loader.remove();
  if(!ready){
    title.text('Page is not available.');
    content.text('Error: "'+fname+'" is not available.');
    return;
  }
  /* initialize section */
  let spaceSection=new window[fname](query,app,env);
  bodyHeader.text(sectionName);
  bodyHeader.dataset.division=section;
  /* menus */
  let menus=spaceSection.hasOwnProperty('menus')
    &&Array.isArray(spaceSection.menus)
    ?spaceSection.menus:[],
  dashMenu=[{namespace:'dashboard',name:'Dashboard',icon:'dashboard'}];
  if(!menus.find(v=>v.namespace=='dashboard')){
    menus=[...dashMenu,...menus];
  }
  for(let mn of menus){
    let mnold=document.querySelector('[data-namespace="'+mn.namespace+'"]');
    if(mnold){continue;}
    let mno=this.addMenu(
      typeof mn.name==='string'?mn.name
        :typeof mn.namespace==='string'?mn.namespace:'-',
      typeof mn.icon==='string'?mn.icon:'thumb-tack',
      typeof mn.callback==='function'?mn.callback:function(){
        if(typeof mn.namespace==='string'){
          return env.go([section,mn.namespace]);
        }
      },
      typeof mn.color==='string'?mn.color:'#ddd'
    );
    mno.dataset.namespace=mn.namespace;
  }
  menu.append(logoutMenu);
  /* section -- @require: function/method dashboard */
  if(typeof spaceSection[sectionMethod]!=='function'){
    title.text('Page is not available.');
    content.text('Error: "'+fname+'\\'+sectionMethod+'" is not available.');
    return;
  }
  return spaceSection[sectionMethod](path.param);
};
/* select */
this.select=function(data={},selected='',name=''){
  let div=app.element,
    init=div('div',{'class':'select-init'}),
    opts=div('div',{'class':'select-options'}),
  main=div('div',{
    'class':'select',
    'tabindex':'0',
    'contenteditable':'false',
    'name':name,
  },[init,opts]);
  main.value='';
  init.opts=opts;
  init.main=main;
  init.clickOn(function(){
    this.opts.classList.remove('select-options-hide');
    if(this.main.style.width==''){
      this.main.style.width=this.main.offsetWidth+'px';
      this.opts.style.maxWidth=this.main.offsetWidth+'px';
    }
  });
  for(let key in data){
    let value=data[key],
    opt=div('div',{
      'class':'select-option',
      'data-value':key,
      'data-text':value,
      'tabindex':'0',
    }).text(value).appendTo(opts);
    opt.main=main;
    opt.init=init;
    opt.opts=opts;
    opt.clickOn(async function(){
      this.opts.classList.add('select-options-hide');
      if(typeof this.main.onchange==='function'
        &&this.main.value!=this.dataset.value){
        this.main.value=this.dataset.value;
        this.main.onchange(this.main);
      }
      this.main.value=this.dataset.value;
      this.init.text(this.dataset.text);
      let opts=document.querySelectorAll('div.select-option-selected');
      for(let i=0;i<opts.length;i++){
        opts[i].classList.remove('select-option-selected');
      }
      this.classList.add('select-option-selected');
    });
    if((init.innerText==''&&!data.hasOwnProperty(selected))
      ||key==selected){
      init.text(value);
      main.value=key;
      opt.classList.add('select-option-selected');
    }
  }
  if(init.innerText==''){
    init.text('...');
  }
  opts.classList.add('select-options-hide');
  main.init=init;
  main.opts=opts;
  main.open=function(){
    this.init.click();
  };
  main.close=function(){
    this.opts.classList.add('select-options-hide');
  };
  return main;
};
/* get path */
this.getPath=function(){
  let path=location.hash.substr(1).split('?')[0].split('/');
  path=path.map(v=>decodeURIComponent(v));
  return {
    section:path[0]?decodeURIComponent(path[0]):'profile',
    method:path[1]?decodeURIComponent(path[1]):'dashboard',
    param:path[2]?decodeURIComponent(path[2]):null,
  };
};
/* menu add */
this.addMenu=function(text,icon,cb,color='#ddd'){
    let menu=document.querySelector('.menu'),
    div=document.createElement('div'),
    di=document.createElement('i'),
    dt=document.createElement('div');
    div.append(di);
    div.append(dt);
    menu.append(div);
    div.classList.add('menu-each');
    di.classList.add('fa');
    di.classList.add('fa-'+icon);
    di.style.color=color;
    dt.classList.add('menu-text');
    dt.innerText=text;
    div.title=text;
    div.callback=typeof cb==='function'?cb:function(){};
    div.onclick=function(){
      let shadow=document.querySelector('.menu-shadow');
      if(shadow){shadow.click();}
      this.callback();
    };
    return div;
};
/* menu movable */
this.menuMovable=function(){
  if(!window.hasOwnProperty('ontouchstart')){return;}
  window.addEventListener('touchend',function(e){
    let menuButton=document.querySelector('.menu-button'),
    webFrame=document.querySelector('.website-frame');
    if(!menuButton||webFrame||!window.MENU_MOVABLE_LEFT){
      window.MENU_MOVABLE_LEFT=false;
      return;
    }
    let isHide=window.MENU_MOVABLE_LEFT.hide,
    x=e.changedTouches?e.changedTouches[0].pageX:e.screenX,
    left=(x-window.MENU_MOVABLE_LEFT.x)+window.MENU_MOVABLE_LEFT.l;
    window.MENU_MOVABLE_LEFT=false;
    if(!isHide){
      menuButton.click();
    }else if(left<-50){
      let shadow=document.querySelector('.menu-shadow');
      if(shadow){shadow.click();}
    }
  },false);
  window.addEventListener('touchstart',function(e){
    let menu=document.querySelector('.menu'),
    webFrame=document.querySelector('.website-frame');
    if(!menu||webFrame){return;}
    let x=e.changedTouches?e.changedTouches[0].pageX:e.screenX,
    l=menu.offsetLeft;
    if(l===0||x>15){
      if(x>100){
        window.MENU_MOVABLE_LEFT={x:x,l:l,menu:menu,hide:true};
      }return;
    }window.MENU_MOVABLE_LEFT={x:x,l:l,menu:menu,hide:false};
  },false);
};
};


