/* space.profile.js */
GLOBALS.space.push(...[
  'profile/dashboard',
]);
function SpaceProfile(_query,_app,_env){
const query=_query,
  app=_app,
  env=_env;
this.menus=[
];
this.dashboard=async function(param){
  /* get title and content element */
  let title=document.querySelector('.title'),
  content=document.querySelector('.content'),
  div=app.element,
  _this=this;
  /* title */
  title.text('Dashboard');
  /* content */
  env.pre('UID: '+env.user.profile.uid);
  let profile=env.user.profile,
  defPhoto=profile.photoURL||'files/image/nophoto.png',
  defName=profile.displayName||'...',
  img=div('img',{src:defPhoto}),
  input=div('input',{type:'file',accept:'image/*'}),
  photo=div('div',{'class':'profile-photo'},[img,input])
    .appendTo(content),
  table=app.table().appendTo(content);
  table.classList.add('profile-data');
  let trName=table.row('Name',defName);
  table.row('Email',profile.email);
  table.row('Verified',profile.emailVerified);
  let trScope=table.row('Scope',''),
  tdScope=trScope.childNodes[1],
  tdName=trName.childNodes[1];
  for(let scope of env.user.scope){
    div('div',{
      'class':'user-scope',
      'data-scope':scope,
    }).text(scope).appendTo(tdScope).clickOn(async function(){
      env.go([this.dataset.scope]);
    });
  }
  input.on('change',async function(){
    let file=this.files[0],
    loader=app.loader(),
    path='private/'+env.user.profile.uid+'/profile/photoURL',
    url=await env.upload(file);
    if(url){
      env.user.profile.photoURL=url;
      let res=await app.db.write(path,url);
    }
    img.src=url;
    loader.remove();
  });
  tdName.clickOn(async function(){
    let name=await app.prompt('New Name',env.user.profile.displayName);
    if(!name){return;}
    let loader=app.loader(),
    path='private/'+env.user.profile.uid+'/profile/displayName',
    res=await app.db.write(path,name);
    if(res){
      env.user.profile.displayName=name;
      this.text(name);
    }
    loader.remove();
  });
  this.pre('user/data',app.likeJSON(env.user.data));
};
/* pre */
this.pre=function(){
  let pre=app.pre.apply(app,arguments);
  pre.style.fontSize='0.7rem';
  pre.style.border='0.01rem solid #ccc';
  pre.style.borderLeft='0.3rem solid #fd5';
  pre.style.padding='0.3rem';
  return pre;
};
};


