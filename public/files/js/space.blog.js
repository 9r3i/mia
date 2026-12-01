/* space.blog.js */
GLOBALS.space.push(...['blog/dashboard','blog/edit']);
function SpaceBlog(_query,_app,_env){
const query=_query,
  app=_app,
  env=_env;
this.menus=[
  {namespace:'dashboard',name:'Dashboard',icon:'dashboard'},
  {namespace:'edit',name:'New Post',icon:'pencil'},
];
this.dashboard=async function(param){
  /* get title and content element */
  let title=document.querySelector('.title'),
  content=document.querySelector('.content'),
  div=app.element,
  path='public/posts',
  loader=app.contentLoader(),
  localPosts=await app.get('files/db/posts.json'),
  write=await app.db.write(path,Object.values(app.parseJSON(localPosts))),
  posts=await app.db.read(path);
  loader.remove();
  posts=Object.values(posts);
  /* title */
  title.text('Dashboard');
  /* content */
  let i=posts.length;
  while(i--){
    let post=posts[i],
    title=div('div',{'class':'post-title'}).text(post.title),
    picture=div('div',{'class':'post-picture'}),
    time=div('div',{'class':'post-time'}).text(app.parseDatetime(post.date+' '+post.time)),
    view=div('button',{'class':'button-tosca','data-id':post.id}).text('View'),
    edit=div('button',{'class':'button-blue','data-id':post.id}).text('Edit'),
    del=div('button',{'class':'button-red','data-id':post.id}).text('Delete'),
    buttons=div('div',{'class':'post-buttons'},[view,edit,del]),
    el=div('div',{'class':'post'},[picture,title,time,buttons])
      .appendTo(content);
    picture.style.backgroundImage='url("'+post.picture+'")';
    view.clickOn(function(){
      let isLocal=/^localhost|127\.0\.0\.1$/.test(location.hostname),
      url=isLocal
        ?'?app=blog#post/'+this.dataset.id
        :'https://9r3i.github.io/#post/'+this.dataset.id;
      window.open(url,'_blank');
    });
    edit.clickOn(function(){
      app.go('blog/edit?id='+this.dataset.id);
    });
    del.clickOn(async function(){
      let yes=await app.confirm('Delete this post?');
      if(!yes){return;}
      let loader=app.loader(),
      key=posts.findIndex(v=>v.id==this.dataset.id);
      delete posts[key];
      posts=Object.values(posts);
      posts.sort((a,b)=>a.id-b.id);
      await app.db.write(path,posts);
      loader.remove();
      app.go('blog');
    });
  }
};
this.edit=async function(param){
  /* get title and content element */
  let title=document.querySelector('.title'),
  content=document.querySelector('.content'),
  div=app.element,
  path='public/posts',
  loader=app.contentLoader(),
  posts=await app.db.read(path);
  loader.remove();
  if(!posts){
    content.test('Failed to get data.');
    return;
  }
  posts=Object.values(posts);
  let def={
    id:this.lastID(posts,true),
    title:'',
    content:'',
    date:(new Date).toISOString().split('T')[0],
    time:(new Date).toISOString().split('T')[1].substr(0,5),
    author:env.user.profile.displayName||'',
    picture:'',
  },
  id=query.hasOwnProperty('id')?query.id:def.id,
  ikey=posts.findIndex(v=>v.id==id),
  post=posts.find(v=>v.id==id)||def;
  /* title */
  title.text((ikey>=0?'Edit':'New')+' Post #'+post.id);
  /* content */
  let head=div('input',{
    name:'title',
    type:'text',
    maxlength:100,
    placeholder:'Title',
    value:post.title,
  }),
  body=div('textarea',{name:'content',placeholder:'Content'}).content(post.content),
  author=div('input',{
    name:'author',
    type:'text',
    maxlength:100,
    placeholder:'Author',
    value:post.author,
  }),
  picture=div('input',{
    name:'picture',
    type:'text',
    maxlength:200,
    placeholder:'Picture',
    value:post.picture,
  }),
  file=div('input',{
    type:'file',
    accept:'image/*',
  }),
  hid=div('input',{type:'hidden',name:'id',value:post.id}),
  date=div('input',{type:'date',name:'date',value:post.date}),
  time=div('input',{type:'time',name:'time',value:post.time}),
  save=div('button',{'class':'button-blue'}).text('Save'),
  form=div('div',{'class':'editor'},[
    div().text('Title'),head,
    div().text('Content'),body,
    div().text('Date & Time'),date,time,
    div().text('Author'),author,
    div().text('Picture'),picture,file,
    save,hid,
  ]).appendTo(content);
  save.clickOn(async e=>{
    let stext=save.innerText;
    save.disable=true;
    save.text('Saving...');
    let data=app.formSerialize();
    data.id=parseInt(data.id,10);
    let key=posts.findIndex(v=>v.id==data.id);
    if(key>=0){
      posts[key]=data;
    }else{
      posts.push(data);
    }
    posts=Object.values(posts);
    posts.sort((a,b)=>a.id-b.id);
    let res=await app.db.write(path,posts),
    pre=div('pre').text(res?'Saved.':'Failed to save data.');
    form.insertBefore(pre,save);
    await app.sleep(1000);
    pre.remove();
    save.text(stext);
    save.disable=false;
    if(key<0){app.go('blog');}
  });
  file.on('change',async function(){
    let loader=app.loader(),
    url=await env.uploadDirect(this.files[0]);
    loader.remove();
    if(url){
      picture.value=url;
    }
  });
};
this.lastID=function(data,plus=false){
  let last=0,
  rand=Math.ceil(Math.random()*9);
  for(let d of data){
    if(d.hasOwnProperty('id')&&parseInt(d.id,10)>last){
      last=parseInt(d.id,10);
    }
  }
  return plus?last+rand:last;
};
};


