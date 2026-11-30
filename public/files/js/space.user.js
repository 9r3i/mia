/* space.user.js */
GLOBALS.space.push(...[
  'user/dashboard',
  'user/edit',
]);
function SpaceUser(_query,_app,_env){
const query=_query,
  app=_app,
  env=_env;
this.menus=[
  {namespace:'dashboard',name:'Dashboard',icon:'dashboard'},
];
this.dashboard=async function(param){
  /* get title and content element */
  let title=document.querySelector('.title'),
  content=document.querySelector('.content'),
  div=app.element;
  /* title */
  title.text('Dashboard');
  /* read private data */
  let loader=app.loader(),
  private=await app.db.read('private'),
  defPhoto='files/image/nophoto.png';
  loader.remove();
  if(!private){
    content.text('Error: You need to be an admin.');
    return;
  }
  for(let uid in private){
    let user=private[uid],
    isAdmin=uid==env.user.profile.uid,
    scopes=user.scope||['profile'],
    photo=div('img',{src:user.profile.photoURL||defPhoto}),
    email=div('div',{'class':'user-email fa fa-envelope'})
      .text(user.profile.email),
    scope=div('div',{'class':'user-scope'}),
    edit=div('button',{
      'class':'button-blue',
      'data-uid':uid,
    }).text('Edit').clickOn(async function(){
      env.go(['user','edit'],{uid:this.dataset.uid});
    }),
    buttons=div('div',{'class':'user-buttons'},[edit]),
    each=div('div',{
      'class':'user-each'+(isAdmin?' user-admin':''),
      'data-uid':uid,
      'data-email':user.profile.email,
    },[photo,email,scope,buttons]).appendTo(content);
    for(let scp of scopes){
      div().text(scp).appendTo(scope);
    }
  }
};
this.edit=async function(parameter){
  /* get title and content element */
  let title=document.querySelector('.title'),
  content=document.querySelector('.content'),
  div=app.element,
  param=query.hasOwnProperty('uid')?query.uid:null;
  /* check paran */
  if(!param){
    content.text('Error: Invalid UID.');
    return;
  }
  /* title */
  title.text('Edit User');
  /* read private data */
  let loader=app.contentLoader(),
  user=await app.db.read('private/'+param),
  defPhoto='files/image/nophoto.png';
  loader.remove();
  if(!user){
    content.text('Error: Failed to get user data.');
    return;
  }
  /* form */
  let input=div('input',{type:'text',placeholder:'Scope...'}),
  scopes=div('div',{'class':'user-scope'}),
  available=div().text('Available scopes: '+env.scopes.join(', ')),
  form=div('div',{'class':'user-each'},[available,input,scopes])
    .appendTo(content),
  userScopes=user.scope||['profile'];
  input.userScopes=userScopes;
  input.on('keyup',async function(e){
    if(this.value==''||e.keyCode!==13){return;}
    if(!env.scopes.includes(this.value)){
      await app.alert('Invalid scope "'+this.value+'".');
      return;
    }
    if(this.userScopes.includes(this.value)){
      await app.alert('Scope has been added.');
      return;
    }
    this.disabled=true;
    this.userScopes.push(this.value);
    let loader=app.loader(),
    path='private/'+param+'/scope',
    res=await app.db.write(path,this.userScopes);
    /* add new scope */
    div('div',{'data-scope':this.value}).text(this.value)
      .appendTo(scopes).clickOn(async function(){
        let yes=await app.confirm('Delete scope "'+this.dataset.scope+'"?');
        if(!yes){return;}
        let loader=app.loader(),
        path='private/'+param+'/scope',
        index=input.userScopes.indexOf(this.dataset.scope);
        delete input.userScopes[index];
        input.userScopes=Object.values(input.userScopes);
        await app.db.write(path,input.userScopes);
        loader.remove();
        this.remove();
      });
    loader.remove();
    this.value='';
    this.disabled=false;
  });
  for(let scope of userScopes){
    div('div',{'data-scope':scope}).text(scope)
      .appendTo(scopes).clickOn(async function(){
        let yes=await app.confirm('Delete scope "'+this.dataset.scope+'"?');
        if(!yes){return;}
        let loader=app.loader(),
        path='private/'+param+'/scope',
        index=input.userScopes.indexOf(this.dataset.scope);
        delete input.userScopes[index];
        input.userScopes=Object.values(input.userScopes);
        await app.db.write(path,input.userScopes);
        loader.remove();
        this.remove();
      });
  }
  /* content */
  env.pre('private',app.likeJSON(user,4));
};
};


