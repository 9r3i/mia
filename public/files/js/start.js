/* global constant */
const FBUSER={
  uid:null,
  email:null,
},
HOSTS=[
  'http://127.0.0.1:9301/', // --> 0
  'http://127.0.0.1:9301/files/', // --> 1
  'https://9r3i.github.io/mia/public/', // --> 2
  'https://raw.githubusercontent.com/9r3i/mia/master/public/files/', // --> 3
  'https://rawfo.vercel.app/9r3i/mia/master/public/files/', // --> 4
  'https://9r3i.github.io/sabunjelly/files/', // --> 5
  'https://9r3i.github.io/mia/public/files/', // --> 6
],
HKEY=6,
HOST=GLOBALS.host||HOSTS[HKEY],
DBNAME='starter',
APPNAME='9r3i\\mia\\app@firebase::start',
LOCK=new Audio(HOST+'audio/car-lock.mp3'),
NOTE=new Audio(HOST+'audio/iphone-notification.mp3'),
CONFIG={
  appClicked:null,
},
PAGES=[
/* home page route */
[
  '',
  'Home',
  async function(query,app,env){
  document.body.innerHTML='';
  let content=app.element('div',{'class':'content'}),
  main=app.element('div',{id:'main'},[content])
    .appendTo(document.body);
  main.classList.add('chat-bg');
  app.pre(APPNAME+'\\home');
  /* apps */
  let apps=[
    {ns:'start',name:'Start',icon:'image/blackapple.png'},
    {ns:'silsilah',name:'Silsilah',icon:'image/silsilah.png'},
    {ns:'quiz',name:'Quiz',icon:'image/score-80.png'},
    {ns:'monitoring',name:'Monitoring',icon:'image/topic-80.png'},
    {ns:'chat',name:'Chat',icon:'image/chat.png'},
    {ns:'tree',name:'Family Tree',icon:'image/prophet-family-tree.png'},
    {ns:'fblog',name:'Cleanjelly',icon:'image/cleanjelly.png'},
    {ns:'mblog',name:'M-Blog',icon:''},
    {ns:'hblog',name:'H-Blog',icon:''},
    {ns:'rblog',name:'R-Blog',icon:''},
    {ns:'gaino',name:'Gaino Blog',icon:''},
    {ns:'force',name:'Firesite',icon:'image/force.png'},
    {ns:'firebase',name:'Firebase Test',icon:'image/firebase.png'},
    {ns:'test',name:'Test One',icon:''},
    {ns:'test2',name:'Test Loader',icon:''},
    {ns:'test3',name:'Test Bubble',icon:''},
    {ns:'test4',name:'Test Four',icon:''},
    {ns:'space',name:'Space',icon:'image/space.png'},
    {ns:'blog',name:'Blog',icon:'image/user.png'},
    {ns:'mapp',name:'Mobile UI',icon:''},
    {ns:'worker',name:'Worker',icon:''},
    {ns:'sse',name:'SSE',icon:''},
    {ns:'blogapp',name:'Blog App',icon:''},
    {ns:'blogapp0',name:'Blog Zero',icon:''},
    {ns:'explorer',name:'Explorer',icon:'image/explorer.png'},
    {ns:'mho',name:'MHO Table',icon:''},
  ],
  aloaded=[],
  grid=app.element('div',{'class':'grid'}).appendTo(content);
  for(let ap of apps){
    let gap=app.element('div',{
      'data-ns':ap.ns,
      'data-name':ap.name,
      'class':'grid-each',
    }).appendTo(grid);
    gap.clickOn(async function(){
      if(CONFIG.appClicked!==this.dataset.ns){
        let eachs=document.getElementsByClassName('grid-each-selected');
        for(let i=0;i<eachs.length;i++){
          eachs[i].classList.remove('grid-each-selected');
        }
        this.classList.add('grid-each-selected');
        CONFIG.appClicked=this.dataset.ns;
        await app.sleep(2000);
        CONFIG.appClicked=null;
        this.classList.remove('grid-each-selected');
        return;
      }
      CONFIG.appClicked=null;
      this.classList.remove('grid-each-selected');
      location.assign('?app='+this.dataset.ns);
    });
    let icon=new Image,
    name=app.element('div',{'class':'grid-each-name'}).text(ap.name);
    icon.onerror=function(){
      this.src=HOST+'files/image/thumb.jpg';
    };
    icon.src=HOST+'files/'+ap.icon;
    gap.append(icon);
    gap.append(name);
    aloaded.push(ap.ns);
    gap.on('contextmenu',function(e){
      e.preventDefault();
      app.alert({
        namespace:this.dataset.ns,
        appname:this.dataset.name,
      });
      return false;
    });
  }
  /* pre */
  app.pre({
    loaded:GLOBALS.loaded,
    path:location.pathname,
    query:app.parseQuery(location.search.substr(1)),
    powered:{
      by:'9r3i',
      url:'https://github.com/9r3i',
    },
  });
  //app.pre(location);
  /* buttons */
  let buttons=app.element('div',{'class':'content-buttons'}).appendTo(content);
  for(let appname of GLOBALS.apps){
    if(aloaded.includes(appname)){continue;}
    let el=app.element('button',{'class':'button-yellow','data-app':appname}).text(appname).clickOn(function(){
      window.location.assign('?app='+this.dataset.app);
    }).appendTo(buttons);
  }
  /* end of the page */
}],
/* admin page route */
[
  'admin',
  'Admin',
  async function(query,app,env){
    document.body.innerHTML='';
    app.loader();
    return userinfo(async user=>{
      if(user){
        FBUSER.uid=user.uid;
        FBUSER.email=user.email;
        return adminPage(query,app,env);
      }else{
        return loginPage(query,app,env);
      }
    });
  },
  {
    setRow:function(minus=false){
      let ec=document.getElementById('editor-content'),
      ers=document.getElementById('editor-row-size');
      if(!ec||!ers){return;}
      let cmh=ec.style.height,
      mh=parseInt(cmh),
      vh=minus?mh-10:mh+10;
      ec.style.height=vh+'px';
      ers.value=vh;
    },
  }
],
/* test page route */
[
  'test',
  'Test',
  async function(query,app,env){
  document.body.innerHTML='';
  app.pre(APPNAME+'\\test');
  let content=app.element('div',{'class':'content'}),
  main=app.element('div',{id:'main'},[content])
    .appendTo(document.body),
  load=app.contentLoader();
  url='https://sabunjel-default-rtdb.asia-southeast1.firebasedatabase.app/access/user.json',
  urlSilsilah='https://silsilah200-default-rtdb.asia-southeast1.firebasedatabase.app/.json',
  post=await readPost(query.hasOwnProperty('pid')?query.pid:'');
  load.remove();
  if(post.hasOwnProperty('content')){
    let text=post.content;
    app.pre(text);
    let locale={
      'Sunda':'su-ID',
      'Indonesia':'id-ID',
      'Jawa':'jv-ID',
      'Russian':'ru-RU',
      'Arab':'ar-AR',
      'German':'de-DE',
      'China':'zh-CN',
      'Japan':'ja-JP',
      'Korea':'ko-KR',
      'English US':'en-US',
      'English UK':'en-UK',
      'Hindi':'hi-IN',
    };
    for(let lang in locale){
      app.element('button',{
        'class':'button-orange',
        'data-text':'sorodot gaplok',
        'data-locale':locale[lang],
        'data-lang':lang,
      }).appendTo(content).text(lang).clickOn(function(){
        __speak(this.dataset.lang+', '+this.dataset.text+'. '+text,this.dataset.locale);
      });
    }
    return;
  }
  for(let i in post){
    let title=post[i].title;
    app.element('div',{},[
      app.element('a',{href:'#test?pid='+i}).content(title),
    ]).appendTo(content);
  }
  app.element('button',{'class':'button-red'}).appendTo(content).clickOn(function(){
    uploadPage(query,app,env);
  }).text('Upload');
  app.pre(post);
  app.pre(app);
}],
];


/* ===================[ initialize ]=================== */

/* anonymously initialize */
;async function start(){
  //if(true){return;}
  document.body.innerHTML='';
  let app=new mia;
  app.loader();
  /* get ready */
  let ready=await onFunctionReady('listen');
  document.body.innerHTML='';
  app.pre({ready});
  /* unloaded */
  if(GLOBALS.unloaded.length>0){
    app.alert(GLOBALS.unloadedText);
    return;
  }
  /* initialize */
  for(let page of PAGES){
    app.routes.push(page);
  }
  /* initialize */
  if(ready){
    app.init();
  }
  /* end of statement */
};

/* =====================[ blog ]===================== */

function __speak(s,l='en-US'){
  if(typeof s!=='string'){return false;}
  var p=new SpeechSynthesisUtterance();
  p.text=s;
  p.volume=1;
  p.rate=1.03;
  p.pitch=1;
  p.lang=l;
  window.speechSynthesis.speak(p);
  return true;
};


/* upload page */
function uploadPage(query,app,env){
  document.body.innerHTML='';
  let content=app.element('div',{'class':'content'}),
  main=app.element('div',{id:'main'},[content])
    .appendTo(document.body),
  input=app.element('input',{
    'class':'family-photo-input',
    'type':'file',
    'accept':'image/*',
  }).appendTo(content);
  input.onchange=function(){
    let file=this.files[0],
    esize=200,
    imgx=new Image;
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
      let canvas=app.element('canvas',{
        width:esize,
        height:esize,
      }),
      ctx=canvas.getContext('2d');
      ctx.drawImage(imgx,sx,sy,iw,ih,0,0,esize,esize);
      canvas.appendTo(content);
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
      app.alert(res,3);
    };
    imgx.src=URL.createObjectURL(file);
  };
};

/* =====================[ blog ]===================== */

/* admin page */
async function adminPage(query,app,env){
  document.body.innerHTML='';
  /* main element */
  let header=app.element('header',{'class':'admin-header'}),
  content=app.element('div',{'class':'admin-content'}),
  main=app.element('div',{'id':'main'},[
    header,content
  ]).appendTo(document.body);
  /* load data */
  app.title('Admin');
  let load=app.contentLoader('admin-content'),
  site=await readData('site'),
  post=await readPost();
  load.remove();
  /* logout */
  app.element('button',{}).text('@'+FBUSER.email.split('@')[0]).appendTo(header).clickOn(function(){
    app.go('admin');
  });
  app.element('button',{'class':'button-red button-float-right'}).text('Logout').appendTo(header).clickOn(async function(){
    LOCK.play();
    let yes=await app.confirm('Logout now?\n'+FBUSER.email);
    if(!yes){return;}
    return await logout();
  });
  app.element('button',{'class':'button-green button-float-right'}).text('New Post').appendTo(header).clickOn(async function(){
    return app.go('admin?add');
  });
  app.element('button',{'class':'button-orange button-float-right'}).text('Config').appendTo(header).clickOn(async function(){
    return app.go('admin?config');
  });
  /* config */
  if(query.hasOwnProperty('config')){
    /* set the form */
    let scontent=app.likeJSON(site,9),
    form=app.element('div',{'class':'editor'},[
      app.element().text('Site Config'),
      app.element('textarea',{
        name:'content',
        placeholder:'Content',
        id:'editor-content',
        style:'height:9rem;',
      }).content(scontent),
      app.element('div',{'class':'editor-row'},[
        app.element('button',{
          'class':'button-orange',
        }).text('-')
          .clickOn(function(){
            return env.setRow(true);
        }),
        app.element('input',{
          type:'number',
          readonly:'readonly',
          value:9,
          id:'editor-row-size'
        }),
        app.element('button',{
          'class':'button-orange',
        }).text('+')
          .clickOn(function(){
            return env.setRow();
        }),
      ]),
    ]).appendTo(content),
    save=app.element('button',{'class':'button-blue'}).text('Save').appendTo(form);
    /* save the post */
    save.clickOn(async function(e){
      let serial=app.formSerialize(),
      data=null;
      try{
        data=JSON.parse(serial.content);
      }catch(e){return false;}
      if(!data){return await app.alert('Invalid JSON format!');}
      let stext=this.innerText;
      this.disabled=true;
      this.text('Saving...');
      let res=await writeData('site',data);
      this.disabled=false;
      this.text(stext);
      if(!res){
        let pre=app.element('pre').text('Failed to save!');
        form.insertBefore(pre,save);
        await app.sleep(2000);
        pre.remove();
        return;
      }
      let pre=app.element('pre').text('Saved!');
      form.insertBefore(pre,save);
      await app.sleep(2000);
      pre.remove();
    });
    return;
  }
  /* edit */
  if(query.hasOwnProperty('edit')
    ||query.hasOwnProperty('add')){
    let def={
      title:'',
      content:'',
      time:(new Date).getTime(),
      author:'admin',
    },
    isEdit=false;
    if(query.hasOwnProperty('edit')
      &&post.hasOwnProperty(query.edit)){
      def=post[query.edit];
      isEdit=true;
    }
    /* set the form */
    let pid=isEdit?query.edit:'0',
    form=app.element('div',{'class':'editor'},[
      app.element().text('Title'),
      app.element('input',{
        type:'text',
        name:'title',
        maxlength:100,
        placeholder:'Title',
        value:def.title,
      }),
      app.element().text('Content'),
      app.element('textarea',{
        name:'content',
        placeholder:'Content',
        id:'editor-content',
        style:'height:150px;',
      }).content(def.content),
      app.element('div',{'class':'editor-row'},[
        app.element('button',{
          'class':'button-orange',
        }).text('-')
          .on('click',function(){
            return env.setRow(true);
        }),
        app.element('input',{
          type:'number',
          readonly:'readonly',
          value:150,
          id:'editor-row-size'
        }),
        app.element('button',{
          'class':'button-orange',
        }).text('+')
          .on('click',function(){
            return env.setRow();
        }),
      ]),
      app.element('input',{
        type:'hidden',
        name:'time',
        value:(new Date).getTime(),
      }),
      app.element('input',{
        type:'hidden',
        name:'author',
        value:def.author,
      }),
    ]).appendTo(content),
    save=app.element('button',{'class':'button-blue','data-pid':pid,}).text('Save').appendTo(form),
    view=app.element('button',{
      'class':'button-tosca other-button',
      'data-pid':pid,
    }).text('View').clickOn(async function(){
        await this.save.click();
        await this.mia.sleep(500);
        this.mia.go('?pid='+this.dataset.pid);
      });
    if(isEdit){
      view.appendTo(form);
      view.save=save;
    }
    /* save the post */
    save.clickOn(async function(e){
      let stext=this.innerText;
      this.disabled=true;
      this.text('Saving...');
      let data=app.formSerialize();
      data.time=parseInt(data.time);
      let res=isEdit
        ?await writeData('post/'+this.dataset.pid,data)
        :await sendPost(data.title,data.content);
      this.disabled=false;
      this.text(stext);
      if(!res){
        let pre=app.element('pre').text('Failed to save!');
        form.insertBefore(pre,save);
        await app.sleep(2000);
        pre.remove();
        return;
      }
      if(query.hasOwnProperty('add')){
        app.go('admin');
        return;
      }
      let pre=app.element('pre').text('Saved!');
      form.insertBefore(pre,save);
      await app.sleep(2000);
      pre.remove();
    });
    return;
  }
  /* search */
  let search=app.searchForm('title'),
  end=app.element().appendTo(content);
  search.appendTo(content);
  /* each post */
  post=Object.fromEntries(
    Object.entries(post).reverse()
  );
  for(let pid in post){
    let p=post[pid],
    title=app.element('div',{'class':'post-title'}).text(p.title),
    time=app.element('div',{'class':'post-time'}).text(app.timeago(parseInt(p.time))),
    view=app.element('button',{'class':'button-tosca','data-pid':pid}).text('View').clickOn(function(){
      return app.go('?pid='+this.dataset.pid);
    }),
    edit=app.element('button',{'class':'button-blue','data-pid':pid}).text('Edit').clickOn(function(){
      return app.go('admin?edit='+this.dataset.pid);
    }),
    del=app.element('button',{'class':'button-red','data-pid':pid}).text('Delete').clickOn(async function(){
      let yes=await app.confirm('Delete this post?');
      if(!yes){return;}
      await writeData('post/'+this.dataset.pid,null);
      this.parentNode.parentNode.remove();
    }),
    button=app.element('div',{'class':'post-button'},[view,edit,del]),
    el=app.element('div',{'class':'post','data-title':p.title},[
      title,time,button,
    ]);
    content.append(el);
  }
}

/* login page -- @require: login */
function loginPage(query,app,env){
  document.body.innerHTML='';
  app.title('Login');
    let email=app.element('input',{
      value:'',
      placeholder:'Email',
      maxlength:100,
      type:'email',
      name:'email',
      autocomplete:'off',
      required:true,
    }),
    password=app.element('input',{
      value:'',
      placeholder:'Password',
      maxlength:100,
      type:'password',
      name:'password',
      autocomplete:'off',
      required:true,
    }),
    submit=app.element('button',{'class':'button-orange'}).text('Login'),
    loginForm=app.element('div',{'class':'login'},[
      app.element().text('Email'),
      email,
      app.element().text('Password'),
      password,
      submit,
    ]).appendTo(document.body);
    submit.onclick=async ()=>{
      let stext=submit.innerText;
      submit.disabled=true;
      submit.text('Checking...');
      let res=await login(email.value,password.value);
      if(!res){
        submit.text('Denied');
        loginForm.classList.add('login-shake');
        let text='Invalid username or password.',
        pre=app.element('pre').text(text);
        loginForm.insertBefore(pre,submit);
        await app.sleep(1000);
        submit.disabled=false;
        submit.text(stext);
        pre.remove();
        loginForm.classList.remove('login-shake');
        return;
      }
      submit.text('Redirecting...');
    };
}


/* ===================[ basic ]=================== */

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
    if(window.hasOwnProperty(fn)
      &&typeof window[fn]==='function'){
      return cb(true);
    }else if(i>1000){
      return cb(false);
    }return onFunctionReadyCB(fn,cb,i+1);
  },1);
}

/* decrypt -- @require: binar.js */
function decrypt(s){
  s=typeof s==='string'?s:JSON.stringify(s);
  let a=/^([a-z]+):(\d+):/,
  b=s.match(a);
  if(!b){return null;}
  let c=s.replace(a,''),
  d=new binar(b[1],parseInt(b[2],10)),
  e=d.decrypt(c);
  return e||null;
};

/* encrypt -- @require: binar.js */
function encrypt(s){
  s=typeof s==='string'?s:JSON.stringify(s);
  let a=Math.ceil(Math.random()*99),
  b='abcdefghijklmnopqrstuvwxyz',
  c=b.split('').sort(r=>Math.random()-0.5)
    .join('').substr(0,9),
  d=new binar(c,a),
  e=d.encrypt(s);
  return [c,a,e].join(':');
};


/* =====================[ data ]===================== */

/* read post */
async function readPost(path){
  return await readData('post'+(path?'/'+path:''));
}

/* send post */
async function sendPost(title,content,author='admin'){
  let data={
    title,
    content,
    time:(new Date).getTime(),
    author,
  };
  return await sendData('post',data);
}

/* read data */
async function readData(path){
  return await read(DBNAME+'/'+path);
}

/* send data */
async function sendData(path,data){
  return await send(DBNAME+'/'+path,data);
}

/* write data */
async function writeData(path,data){
  return await write(DBNAME+'/'+path,data);
}


/* =================[ standalone ]================= */

/* test word -- standalone */
function testWord(){
  return 'yang takkan pernah terlupakan selamanya dalam hidupku\nmeskipun hanya sekejap saja\nmeresap dalam jiwa, mengakar dalam hati\ntertanam dalam sukma, terpatri dalam sanubari';
}


