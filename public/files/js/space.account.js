/* space.account.js */
GLOBALS.space.push(...[
  'account/dashboard',
]);
function SpaceAccount(_query,_app,_env){
const query=_query,
  app=_app,
  env=_env;
this.menus=[
  {namespace:'ok'},
  {namespace:'error karena panjang banget tulisannya'},
  {namespace:'temp'},
];
/* pre */
this.pre=function(){
  let pre=app.pre.apply(app,arguments);
  pre.style.fontSize='0.7rem';
  pre.style.border='0.01rem solid #ccc';
  pre.style.borderLeft='0.3rem solid #fd5';
  pre.style.padding='0.3rem';
  return pre;
};
/* dashboard */
this.dashboard=async function(param='empty'){
  /* get title and content element */
  let title=document.querySelector('.title'),
  content=document.querySelector('.content'),
  div=app.element;
  /* title */
  title.text('Dashboard');
  /* width height */
  let wh=this.pre('width x height: '+window.innerWidth+'x'+window.innerHeight);
  window.addEventListener('resize',function(){
    wh.textContent='width x height: '+window.innerWidth+'x'+window.innerHeight;
  },false);
  /* content */
  this.pre('isAdmin: '+env.isAdmin);
  this.pre('path: '+env.path());
  this.pre('param: '+param);
  this.pre('user ',FBUSER);
  this.pre('GLOBALS',GLOBALS);
  /* user private data */
  this.pre('user private data',app.likeJSON(env.user,4));
  
  /* write profile *
  this.pre(await app.db.write('private/'+FBUSER.uid+'/profile',FBUSER));
  //*/
  
  /* write scope *
  this.pre('scope',await app.db.write('admin/'+FBUSER.uid+'/scope',[
    'profile',
  ]));
  //*/
  
  /* public */
  let read=await app.db.read('public');
  this.pre('public',app.likeJSON(read,4));
  
  /* *
  this.pre(await app.db.write('public/posts',[
    {id:1,title:'judul',content:'content',date:'2025-06-09'},
    {id:2,title:'judul',content:'content',date:'2025-11-19'},
    {id:3,title:'judul',content:'content',date:'2026-06-29'},
    {id:4,title:'judul',content:'content',date:'2026-11-25'},
  ]));
  //*/
  
  /* dynamic */
  div('button').text('Dynamic').appendTo(content).clickOn(async function(){
    let path=['profile','temp','yang takkan pernah terlupakan selamanya'];
    path=path.map(v=>encodeURIComponent(v));
    env.go(path);
  });
  
  /* verify */
  div('button').text('Verify').appendTo(content).clickOn(async function(){
    env.go(['damai.cinta.mu']);
  });
  //*/
  
  div('button').text('Zurmia Money').appendTo(content).clickOn(async function(){
    env.go(['zurmia','money']);
  });
  div('button').text('Ext-Web').appendTo(content).clickOn(async function(){
    app.audioPlay(app.host+'files/audio/xp-balloon.mp3');
    env.externalPage('?app=start','Starter');
  });
  
  /* button font */
  div('button').text('Font').appendTo(content).clickOn(async function(){
    this.remove();
    let loader=app.contentLoader(),
    text=await app.fetch('files/css/fontawesome.min.css'),
    match=text.match(/\.fa\-[^:\{]+/g);
    loader.remove();
    for(let i=0;i<match.length;i++){
      let m=match[i].substr(1);
      div('div',{},[
        div('i',{'class':'fa '+m}).text(' '+m),
      ]).appendTo(content);
    }
  });
  //*/
};
};


