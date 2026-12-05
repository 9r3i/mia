/* AppUI - started at december 2nd 2026 */
class AppUI{
/* constructor */
constructor(){
  this.ui=null;
}
/* button -- login with google */
google(){
  let button=this.div('button',{type:'button','class':'google-login-btn'}).html(this.svg('google'));
  return button;
}
/* hero card */
hero(title='',desc=''){
  let div=this.div,
  h2=div('h2').text(title),
  span=div('span').text(desc),
  confirm=div('button',{'class':'btn btn-confirm-light',type:'button'}).text('Confirm'),
  actions=div('div',{'class':'hero-actions'},[confirm]),
  card=div('section',{'class':'hero-card'},[h2,span,actions]);
  if(this.ui){card.appendTo(this.ui.main);}
  confirm.card=card;
  return confirm;
}
/* card */
card(title='',desc='',status=''){
  let div=this.div,
  h3=div('h3').text(title),
  p=div('p').text(desc),
  info=div('div',{'class':'card-info'},[h3,p]),
  badge=div('span',{'class':'badge'}).text(status),
  top=div('div',{'class':'card-top'},[info,badge]),
  decline=div('button',{'class':'btn btn-outline',type:'button'}).text('Decline'),
  confirm=div('button',{'class':'btn btn-confirm',type:'button'}).text('Confirm'),
  actions=div('div',{'class':'card-actions'},[decline,confirm]),
  card=div('article',{'class':'card'},[top,actions]);
  if(this.ui){card.appendTo(this.ui.main);}
  decline.card=card;
  decline.clickOn(async function(){
    this.card.remove();
  });
  confirm.card=card;
  return confirm;
}
/* section title */
title(text){
  let h2=this.div('h2',{'class':'section-title'}).text(text);
  if(this.ui){h2.appendTo(this.ui.main);}
  return h2;
}
/* table */
table(){
  let div=this.div,
  thead=div('thead'),
  tbody=div('tbody'),
  table=div('table',{'class':'data-table'},[thead,tbody]),
  wrapper=div('div',{'class':'table-wrapper'},[table]),
  card=div('div',{'class':'table-card'},[wrapper]);
  table.thead=thead;
  table.tbody=tbody;
  table.header=function(){
    let tr=div('tr');
    for(let i=0;i<arguments.length;i++){
      let arg=arguments[i],
      th=div('th').appendTo(tr);
      th.append(arg);
    }
    tr.appendTo(this.thead);
    return tr;
  };
  table.row=function(){
    let tr=div('tr');
    for(let i=0;i<arguments.length;i++){
      let arg=arguments[i],
      td=div('td').appendTo(tr);
      td.append(arg);
    }
    tr.appendTo(this.tbody);
    return tr;
  };
  table.button=function(text='',cname='confirm'){
    return div('button',{type:'button','class':'btn-table btn-'+cname}).text(text);
  };
  table.status=function(text='',stat='done'){
    return div('span',{'class':'status-'+stat}).text(text);
  };
  if(this.ui){card.appendTo(this.ui.main);}
  return table;
}
/* form */
form(){
  let div=this.div,
  main=div('form',{'class':'form-card','action':'#','method':'post'});
  main.input=function(name='',value='',label='',type='text',required=false){
    let input=div('input',{
      name:name,
      value:value,
      id:name,
      placeholder:label+'...',
      class:'form-control',
      type:type,
    }),
    title=div('label',{'for':name}).text(label),
    group=div('div',{'class':'form-group'},[title,input]);
    if(required){input.required=true;}
    group.appendTo(this);
    return input;
  };
  main.textarea=function(name='',value='',label='',required=false){
    let textarea=div('textarea',{
      name:name,
      id:name,
      placeholder:label+'...',
      class:'form-control',
      row:'3',
    }).content(value),
    title=div('label',{'for':name}).text(label),
    group=div('div',{'class':'form-group'},[title,textarea]);
    if(required){textarea.required=true;}
    group.appendTo(this);
    return textarea;
  };
  main.select=function(name='',value='',label='',options={},required=false){
    let select=div('select',{
      name:name,
      id:name,
      class:'form-control',
    }),
    title=div('label',{'for':name}).text(label),
    group=div('div',{'class':'form-group'},[title,select]);
    if(required){select.required=true;}
    group.appendTo(this);
    let os=/^[aiueo]/i.test(label[0])?'n':'',
    opt=div('option',{value:'',disabled:true,selected:true}).content('Select a'+os+' '+label).appendTo(select);
    if(value==''){opt.selected='selected';}
    for(let key in options){
      let option=options[key];
      opt=div('option',{value:key}).content(option).appendTo(select);
      if(value==key){opt.selected='selected';}
    }
    return select;
  };
  main.checkbox=function(name='',values=[],label=''){
    let legend=div('legend',{'class':'group-label'}).text(label),
    stack=div('div',{'class':'choice-stack'}),
    group=div('fieldset',{
      'class':'form-group fieldset-reset',
    },[legend,stack]);
    for(let key in values){
      let val=values[key],
      opt=div('input',{
        value:val.value,
        name:values.length>1?name+'['+key+']':name,
        type:'checkbox',
        class:'choice-input',
      }),
      span=div('span').text(val.text),
      each=div('label',{'class':'choice-check'},[opt,span]);
      if(val.checked){opt.checked=true;}
      each.appendTo(stack);
    }
    group.appendTo(this);
    return group;
  };
  main.radio=function(name='',values=[],label=''){
    let radios=[],
    legend=div('legend',{'class':'group-label'}).text(label),
    stack=div('div',{'class':'choice-row'}),
    group=div('fieldset',{
      'class':'form-group fieldset-reset',
    },[legend,stack]);
    for(let val of values){
      let opt=div('input',{
        value:val.value,
        name:name,
        type:'radio',
        class:'choice-input',
      }),
      span=div('span').text(val.text),
      each=div('label',{'class':'choice-pill'},[opt,span]);
      if(val.checked){opt.checked=true;}
      each.appendTo(stack);
      radios.push(opt);
    }
    group.appendTo(this);
    return radios;
  };
  main.button=function(text=''){
    let reset=div('button',{'class':'btn btn-outline',type:'reset'}).text('Reset'),
    confirm=div('button',{'class':'btn btn-confirm',type:'submit'}).text(text),
    btns=div('div',{'class':'card-actions'},[reset,confirm]);
    btns.appendTo(this);
    return confirm;
  };
  main.datetime=function(date,time,label=''){
    let dt=(new Date).toISOString().split('T');
    date=date||dt[0];
    time=time||dt[1].substr(0,5);
    let title=div('label',{'for':'date-time'}).text(label),
    idate=div('input',{
      type:'date',
      name:'date',
      class:'form-control',
      value:date,
    }),
    itime=div('input',{
      type:'time',
      name:'time',
      class:'form-control',
      value:time,
    }),
    card=div('div',{'class':'card-actions'},[idate,itime]),
    group=div('div',{'class':'form-group'},[title,card]);
    group.appendTo(this);
    return {
      date:idate,
      time:itime,
    };
  };
  if(this.ui){main.appendTo(this.ui.main);}
  main.submitOn=function(cb){
    cb=typeof cb==='function'?cb:function(){};
    this.onsubmit=function(e){
      e.preventDefault();
      let fdata=new FormData(this),
      data=Object.fromEntries(fdata.entries());
      cb(data,fdata);
      return false;
    };
  };
  return main;
}
/* loader */
loader(){
  if(!this.ui){return;}
  let el=this.ui.loader,
  cname='app-loader-fadeout';
  if(el.classList.contains(cname)){
    el.classList.remove(cname);
  }
  el.dataset.cname=cname;
  el.remove=function(){
    this.classList.add(this.dataset.cname);
  };
  return el;
}
/* alert */
async alert(text=''){
  let pre=this.div('pre').content(JSON.stringify(text,null,2));
  pre.style.overflowX='hidden';
  pre.style.maxHeight='50vh';
  text=typeof text==='string'?text:pre;
  let res=await this.confirm('Alert',pre,false);
  await this.sleep(100);
  return res;
}
/* confirm */
confirm(title,desc,danger=true){
  return new Promise(resolve=>{
    return this.confirmCB(title,desc,resolve,danger);
  });
}
/* confirmCB */
confirmCB(title,desc,cb,danger=true){
  cb=typeof cb==='function'?cb:function(){};
  if(!this.ui){return cb(false);}
  let key=danger?'danger':'confirm',
  dialog=this.ui.dialog[key];
  if(typeof desc==='string'){
    dialog.desc.text(desc);
  }else if(typeof desc==='object'&&desc!==null
    &&typeof desc.appendTo==='function'){
    dialog.desc.innerHTML='';
    dialog.desc.append(desc);
  }else{
    dialog.desc.text('');
  }
  dialog.title.text(title||(danger?'Confirm':'Alert'));
  dialog.toggle.checked=true;
  dialog.cancel.clickOn(function(){return cb(false);});
  dialog.bg.clickOn(function(){return cb(false);});
  dialog.ok.clickOn(function(){return cb(true);});
}
/* basic ui */
basicUI(){
  let div=this.div,
  ctoggle=div('input',{type:'checkbox',id:'confirm-modal-toggle','class':'modal-toggle'}),
  dtoggle=div('input',{type:'checkbox',id:'danger-modal-toggle','class':'modal-toggle'}),
  loader=div('div',{
    'class':'app-loader app-loader-fadeout',
    'role':'status',
    'aria-live':'polite',
  },[
    div('div',{'class':'loader-content'},[
      div('div',{'class':'loader-ring'},[
        div('div',{'class':'loader-core'}),
      ]),
      div('span',{'class':'loader-text'}).text('Loading...'),
    ]),
  ]),
  title=div('h1').text('9r3i\\mia\\app'),
  avatar=div('div',{'class':'avatar'}),
  header=div('header',{'class':'app-header'},[title,avatar]),
  main=div('main',{'class':'app-content content'}),
  navs={
    home:div('button',{'class':'nav-btn',type:'button'}).html(this.svg('home')),
    apps:div('button',{'class':'nav-btn',type:'button'}).html(this.svg('apps')),
    add:div('button',{'class':'nav-btn-primary',type:'button','aria-label':'Add New'}).html(this.svg('add')),
    settings:div('button',{'class':'nav-btn',type:'button'}).html(this.svg('settings')),
    profile:div('button',{'class':'nav-btn',type:'button'}).html(this.svg('profile')),
  },
  nav=div('nav',{'class':'bottom-nav','aria-label':'Primary Navigation'},[...Object.values(navs)]),
  dialog={
    confirm:{
      toggle:ctoggle,
      title:div('h1',{'class':'modal-title',id:'confirm-modal-title'}),
      desc:div('p',{'class':'modal-desc',id:'confirm-modal-desc'}),
      cancel:div('label',{'class':'btn btn-outline','for':'confirm-modal-toggle'}),
      ok:div('label',{'class':'btn btn-confirm','for':'confirm-modal-toggle'}),
      bg:div('label',{'class':'modal-backdrop','for':'confirm-modal-toggle','aria-label':'Close modal'}),
    },
    danger:{
      toggle:dtoggle,
      title:div('h1',{'class':'modal-title',id:'danger-modal-title'}),
      desc:div('p',{'class':'modal-desc',id:'danger-modal-desc'}),
      cancel:div('label',{'class':'btn btn-outline','for':'danger-modal-toggle'}),
      ok:div('label',{'class':'btn btn-danger','for':'danger-modal-toggle'}),
      bg:div('label',{'class':'modal-backdrop','for':'danger-modal-toggle','aria-label':'Close modal'}),
    },
  },
  dialogConfirm=div('div',{
    'class':'modal-layer modal-confirm-layer',
    'role':'dialog',
    'aria-modal':'true',
    'aria-labelledby':'modal-title',
  },[
    dialog.confirm.bg,
    div('div',{'class':'modal-box'},[
      div('div',{'class':'modal-icon'}).html(this.svg('confirm')),
      dialog.confirm.title,dialog.confirm.desc,
      div('div',{'class':'modal-actions'},[
        dialog.confirm.cancel,dialog.confirm.ok,
      ]),
    ]),
  ]),
  dialogDanger=div('div',{
    'class':'modal-layer modal-danger-layer',
    role:'dialog',
    'aria-modal':'true',
    'aria-labelledby':'modal-title',
  },[
    dialog.danger.bg,
    div('div',{'class':'modal-box'},[
      div('div',{'class':'modal-icon modal-icon-danger'}).html(this.svg('danger')),
      dialog.danger.title,dialog.danger.desc,
      div('div',{'class':'modal-actions'},[
        dialog.danger.cancel,dialog.danger.ok,
      ]),
    ]),
  ]),
  temp=div('div',{'class':''}),
  shell=div('div',{'class':'app-shell'},[
    ctoggle,dtoggle,loader,header,main,nav,dialogConfirm,dialogDanger,
  ]);
  dialog.confirm.ok.text('OK');
  dialog.confirm.cancel.text('Cancel');
  dialog.danger.ok.text('Yes');
  dialog.danger.cancel.text('No');
  this.ui={
    ctoggle,dtoggle,loader,
    header,main,nav,
    dialogConfirm,dialogDanger,
    navs,dialog,avatar,title,
  };
  return shell;
}
/* svg tag -- standalone */
svg(tag=''){
  let tags={
    google:`<svg class="google-icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.54-1.14 2.85-2.4 3.72v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.97z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"/></svg><span>Login with Google</span>`,
    danger:`<svg viewBox="0 0 24 24"><polyline points="3 6 5 6 21 6" /><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" /><path d="M10 11v6" /><path d="M14 11v6" /><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" /></svg>`,
    confirm:`<svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12" /></svg>`,
    home:`<svg viewBox="0 0 24 24"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></svg><span>Home</span>`,
    apps:`<svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /></svg><span>Apps</span>`,
    settings:`<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" /></svg><span>Settings</span>`,
    profile:`<svg viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg><span>Profile</span>`,
    add:`<svg viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></svg>`,
  };
  return tags.hasOwnProperty(tag)?tags[tag]:'';
}
/* log -- standalone */
log(){
  let res=[],
  pre=this.div('pre');
  for(let s of arguments){
    res.push(typeof s==='string'?s:JSON.stringify(s,null,4));
  }
  pre.content(res.join('\r\n---\r\n'));
  if(this.ui){pre.appendTo(this.ui.main);}
  return pre;
}
/* sleep -- standalone */
sleep(ms){
  return new Promise(resolve=>{
    setTimeout(resolve,ms);
  });
}
/* html pre dom -- standalone */
pro(){
  let res=[];
  for(let s of arguments){
    res.push(typeof s==='string'?s:JSON.stringify(s,null,4));
  }
  let id='pro-'+(new Date).toISOString().substr(0,10),
  old=document.getElementById(id),
  el=old||document.createElement('pre'),
  closer=document.createElement('div');
  document.body.append(el);
  el.id=id;
  el.innerText=res.join(' -- ');
  el.style.border='0px none';
  el.style.padding='5px';
  el.style.margin='0px';
  el.style.color='#555';
  el.style.backgroundColor='#eed';
  el.style.whiteSpace='pre-wrap';
  el.style.wordBreak='break-all';
  el.style.fontSize='13px';
  el.style.position='fixed';
  el.style.zIndex='99999';
  el.style.width='100vw';
  el.style.height='100vh';
  el.style.top='0px';
  el.style.left='0px';
  el.style.right='0px';
  el.style.bottom='0px';
  el.style.overflowX='hidden';
  el.style.overflowY='auto';
  if(!el.closer){
    closer.innerHTML='+';
    closer.style.position='fixed';
    closer.style.bottom='10px';
    closer.style.right='10px';
    closer.style.transform='rotate(45deg)';
    closer.style.backgroundColor='#b33';
    closer.style.color='#ddd';
    closer.style.fontSize='20px';
    closer.style.fontWeight='bold';
    closer.style.borderRadius='20px';
    closer.style.width='20px';
    closer.style.height='20px';
    closer.style.padding='1px 0px'
    closer.style.lineHeight='20px';
    closer.style.textAlign='center';
    closer.onclick=function(){
      this.parentNode.remove();
    };
    el.append(closer);
    el.closer=closer;
  }
  return el;
}
/* element selector -- standalone */
doc(tagname='body',all=false){
  if(tagname=='body'){return document.body;}
  if(tagname=='head'){return document.head;}
  if(tagname=='html'){return document.documentElement;}
  return all
    ?document.querySelectorAll(tagname)
    :document.querySelector(tagname);
}
/* element creator -- standalone */
div(name='div',attr={},children=[]){
  name=typeof name==='string'?name.toLowerCase():'div';
  attr=typeof attr==='object'&&attr!==null?attr:{};
  children=Array.isArray(children)?children:[];
  let main=document.createElement(name),
  notext=['option','a'];
  /* set attributes */
  for(let k in attr){
    main.setAttribute(k,attr[k]);
  }
  /* add children */
  for(let child of children){
    main.append(child);
  }
  /* add object property and method */
  main.tag=name;
  main.html=function(html=''){
    this.innerHTML=html;
    return this;
  };
  main.text=notext.indexOf(name)>=0?''
    :function(text=''){
    this.innerText=text;
    return this;
  };
  main.content=function(content=''){
    this.textContent=content;
    return this;
  };
  main.appendTo=function(el){
    if(typeof el==='object'&&el!==null
    &&typeof el.append==='function'){
      el.append(this);
    }return this;
  };
  main.clickOn=function(cb){
    if(typeof cb==='function'){
      this.onclick=cb;
    }return this;
  };
  main.on=function(ev,cb){
    cb=typeof cb==='function'?cb:function(){};
    this.addEventListener(ev,cb,false);
    return this;
  };
  /* return the element object */
  return main;
}
}


