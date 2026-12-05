/* app.start.js */
const FBUSER={
  uid:null,
  email:null,
  emailVerified:null,
  displayName:null,
  photoURL:null,
};
/* AppStart -- started december 4th 2026 */
function AppStart(){
this.version='1.0.0';
this.title='__app';
const ui=new AppUI,
div=ui.div,
doc=ui.doc,
pro=ui.pro,
sleep=ui.sleep,
basicUI=ui.basicUI();
doc('html').dataset.size='22';
doc('html').lang='en-US';
/* --------------- extended path --------------- */
this.addPost=async function(query){
  ui.title('Post Add');
  
};
/* --------------- add --------------- */
this.add=async function(query){
  ui.title('Form Test');
  let form=ui.form();
  form.input('title','','Title','text',true);
  form.textarea('content','','Description',true);
  form.datetime(null,null,'Date & Time');
  form.select('option',null,'Option',{
    low:'Lower than before',
    normal:'As usual',
    high:'Higher than before',
  });
  form.radio('radio',[
    {value:'1',text:'One',checked:false},
    {value:'2',text:'Two',checked:false},
    {value:'3',text:'Three',checked:true},
    {value:'4',text:'Four',checked:false},
  ],'Radio Check');
  form.checkbox('check',[
    {value:'1',text:'Hiji',checked:false},
    {value:'2',text:'Dua',checked:false},
    {value:'3',text:'Tilu',checked:true},
    {value:'4',text:'Opat',checked:false},
    {value:'5',text:'Lima',checked:false},
  ],'Check Box');
  form.button('Save');
  form.submitOn(async function(data,fdata){
    await ui.alert({data,fdata});
  });
};
/* home */
this.home=async function(query){
  ui.title('Home');
  //ui.card('title 1','description','status');
  //ui.card('title 2','description','status');
  //ui.card('title 3','description','status');
  let tdata=[
    {id:1,title:'title',content:'description'},
    {id:2,title:'title',content:'description'},
    {id:3,title:'title',content:'description'},
    {id:4,title:'title',content:'description yang agak panjang'},
    {id:5,title:'title',content:'description'},
    {id:6,title:'title',content:'description'},
    {id:7,title:'title',content:'description'},
    {id:8,title:'title',content:'description'},
    {id:9,title:'title',content:'description'},
    {id:10,title:'title',content:'description'},
    {id:11,title:'title',content:'description'},
    {id:12,title:'title',content:'description'},
    {id:13,title:'title',content:'description'},
    {id:14,title:'title',content:'description'},
    {id:15,title:'title',content:'description'},
    {id:16,title:'title',content:'description'},
  ];
  //ui.log({status:true},tdata);
  div('a',{href:'#add/post'}).content('add path').appendTo(ui.ui.main);
};
/* apps */
this.apps=async function(query){
  let tdata=[
    {id:1,title:'title',content:'description'},
    {id:2,title:'title',content:'description'},
    {id:3,title:'title',content:'description'},
    {id:4,title:'title',content:'description yang agak panjang'},
    {id:5,title:'title',content:'description'},
    {id:6,title:'title',content:'description'},
    {id:7,title:'title',content:'description'},
    {id:8,title:'title',content:'description'},
    {id:9,title:'title',content:'description'},
    {id:10,title:'title',content:'description'},
    {id:11,title:'title',content:'description'},
    {id:12,title:'title',content:'description'},
    {id:13,title:'title',content:'description'},
    {id:14,title:'title',content:'description'},
    {id:15,title:'title',content:'description'},
    {id:16,title:'title',content:'description'},
  ];
  ui.title('Table Test');
  let table=ui.table();
  table.header('ID','Title','Content','Action');
  for(let d of tdata){
    //let btn=table.status('Pending','pending');
    //let btn=table.status('Failed','failed');
    //let btn=table.status('Done','done');
    let btn=table.button('Edit','edit');
    table.row.apply(table,[...Object.values(d),btn]);
  }
};
/* settings */
this.settings=async function(query){
  ui.title('Settings');
  /* font size */
  let form=ui.form(),
  size=doc('html').dataset.size,
  values=[
    {value:20,text:'Small',checked:size==20},
    {value:22,text:'Normal',checked:size==22},
    {value:26,text:'Large',checked:size==26},
  ],
  radio=form.radio('size',values,'Font Size');
  radio.forEach(v=>{
    v.on('change',e=>{
      doc('html').dataset.size=e.target.value;
    });
  });
  /*  */
};
/* profile */
this.profile=async function(query){
  ui.title('Profile');
  let button=ui.hero('Welcome',FBUSER.displayName);
  button.text('Logout');
  button.clickOn(async e=>{
    let yes=await ui.confirm('Logout now?','');
    if(!yes){return;}
    this.db.logout();
  });
};
/* --------------- initialize --------------- */
this.init=async function(){
  /* check if everyting is ready */
  let ready=await this.onFunctionReady('Firebase');
  if(!ready){
    document.body.innerHTML='error --> '+(typeof Firebase);
    return;
  }
  /* login with google */
  let params=new URLSearchParams(location.search),
  query=Object.fromEntries(params);
  if(params.has('loginWithGoogle')&&FBUSER.uid===null){
    let fb=new Firebase(this.secret());
    span=doc('span');
    if(span){span.innerText='Waiting...';}
    fb.userinfo(async user=>{
      if(user){
        params.delete('loginWithGoogle');
        location.replace('?'+params.toString());
      }
    });
    await fb.loginGoogle(r=>{
      params.delete('loginWithGoogle');
      location.replace('?'+params.toString());
    },e=>{
      pro(e);
    });
    return;
  }
  /* ui nav buttons */
  for(let key in ui.ui.navs){
    let btn=ui.ui.navs[key];
    btn.dataset.path=key;
    btn.clickOn(function(){
      location.assign('#'+this.dataset.path);
    });
  }
  /* prepare boot loader */
  this.boot=new boot(GLOBALS.host);
  /* prepare database firebase */
  this.db=new Firebase(this.secret());
  /* start listening to user/auth */
  this.listener();
  /* listen to popstate */
  window.onpopstate=async e=>{
    return await this.route();
  };
};
/* callback */
this.route=async function(){
  let hurl=location.hash.substr(1).split('?'),
  path=hurl[0].split('/'),
  searchString=hurl.length>1?hurl[1]:'',
  searchQuery=new URLSearchParams(searchString),
  hQuery=Object.fromEntries(searchQuery),
  uikey=path[0]==''?'home':path[0],
  navButton=ui.ui.navs.hasOwnProperty(uikey)
    ?ui.ui.navs[uikey]:null;
  doc().innerHTML='';
  if(FBUSER.uid){
    doc().append(basicUI);
    let navs=doc('button.active',true);
    for(let i=0;i<navs.length;i++){
      navs[i].classList.remove('active');
    }
    if(navButton){navButton.classList.add('active');}
    let npath=path.slice(1).map(v=>{
      return (v.length>0?v[0].toUpperCase():'_')
        +(v.length>1?v.substr(1):'');
    }).join(''),
    navPath=uikey+npath,
    photoURL=FBUSER.photoURL; //'files/upload/9r3i.jpg';
    ui.ui.avatar.style.backgroundImage='url("'+photoURL+'")';
    ui.ui.title.text(this.title+(navButton?'\\'+navPath:''));
    ui.ui.main.innerHTML='';
    if(!navButton||typeof this[navPath]!=='function'){
      let text='Error: Page is not available.';
      ui.hero(uikey,text).clickOn(function(){
        this.card.remove();
        location.replace('#');
      });
      return;
    }
    return await this[navPath](hQuery);
  }else{
    let button=ui.google();
    button.appendTo(doc());
    button.clickOn(function(){
      let params=new URLSearchParams(location.search),
      query=Object.fromEntries(params);
      params.append('loginWithGoogle','true');
      location.replace('?'+params.toString());
    });
  }
};
/* listener */
this.listener=async function(){
  this.db.userinfo(async user=>{
    if(user){
      FBUSER.uid=user.uid;
      FBUSER.email=user.email;
      FBUSER.displayName=user.displayName;
      FBUSER.photoURL=user.photoURL;
      FBUSER.emailVerified=user.emailVerified;
    }else{
      FBUSER.uid=null;
      FBUSER.email=null;
      FBUSER.displayName=null;
      FBUSER.photoURL=null;
      FBUSER.emailVerified=null;
    }
    return await this.route();
  });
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
/* secret */
this.secret=function(){
  return 'eyJhcGlLZXkiOiJBSXphU3lDa1J0ODRIVGkyS1MwOFA0S1B3UV9qcVVlQXRQeHYyY00iLCJhdXRoRG9tYWluIjoibWFzamlkLTIwMjUuZmlyZWJhc2VhcHAuY29tIiwiZGF0YWJhc2VVUkwiOiJodHRwczovL21hc2ppZC0yMDI1LWRlZmF1bHQtcnRkYi5hc2lhLXNvdXRoZWFzdDEuZmlyZWJhc2VkYXRhYmFzZS5hcHAiLCJwcm9qZWN0SWQiOiJtYXNqaWQtMjAyNSIsInN0b3JhZ2VCdWNrZXQiOiJtYXNqaWQtMjAyNS5maXJlYmFzZXN0b3JhZ2UuYXBwIiwibWVzc2FnaW5nU2VuZGVySWQiOiI0MjM5Nzg1NTAxOTEiLCJhcHBJZCI6IjE6NDIzOTc4NTUwMTkxOndlYjo0Mzg5MGZmZDk1YmVjMDMyMjJhNTVhIiwibWVhc3VyZW1lbnRJZCI6IkctNDFYM0o3UkdFUCJ9';
};
};


