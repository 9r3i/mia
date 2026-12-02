/* space.zurmia.js */
GLOBALS.space.push(...[
  'zurmia/dashboard',
  'zurmia/money',
]);
function SpaceZurmia(_query,_app,_env){
const query=_query,
  app=_app,
  env=_env;
this.menus=[
  {namespace:'dashboard',name:'Dashboard',icon:'dashboard'},
  {namespace:'money',name:'Money',icon:'money'},
];
/* dashboard */
this.dashboard=async function(param='empty'){
  /* get title and content element */
  let title=document.querySelector('.title'),
  content=document.querySelector('.content'),
  div=app.element;
  /* title */
  title.text('Dashboard');
  /* money */
  div('button').text('Zurmia Money').appendTo(content).clickOn(async function(){
    env.go(['zurmia','money']);
  });
  /* width height */
  let wh=this.pre('width x height: '+window.innerWidth+'x'+window.innerHeight);
  window.addEventListener('resize',function(){
    wh.textContent='width x height: '+window.innerWidth+'x'+window.innerHeight;
  },false);
  /* content */
  this.pre('isAdmin: '+env.isAdmin);
  this.pre('path: '+env.path());
  this.pre('param: '+param);
  this.pre('FBUSER',FBUSER);
  this.pre('GLOBALS',GLOBALS);
  /* private/user */
  this.pre('private/user',app.likeJSON(env.user,4));
  
  /* shared *
  let shared=await app.db.read('shared');
  this.pre('shared',app.likeJSON(shared,4));
  //*/
  
  /* public *
  let public=await app.db.read('public');
  this.pre('public',app.likeJSON(public,4));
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
/* money */
this.money=async function(param){
  /* get title and content element */
  let title=document.querySelector('.title'),
  content=document.querySelector('.content'),
  div=app.element;
  /* title */
  title.text('Money');
  /* load data money */
  let loader=app.contentLoader(),
  pathMoney='shared/money',
  initData={
    ayyub:[50000],
    isa:[50000],
    malik:[50000],
    rifa:[50000],
    ulfa:[50000],
    zayd:[50000],
    zzz:[-10000],
  },
  dataMoney=await app.db.read(pathMoney);
  if(!dataMoney){
    let write=await app.db.write(pathMoney,initData);
    dataMoney=await app.db.read(pathMoney);
  }
  loader.remove();
  /* content */
  let table=app.table().appendTo(content),
  keys=Object.keys(dataMoney),
  headerKeys=keys.map(v=>v[0].toUpperCase()+v.substr(1)),
  header=table.rowHead.apply(table,[...headerKeys]),
  max=0,
  inputs=[],
  button=app.element('button',{'class':'button-blue'}).text('Save');
  for(let k in dataMoney){
    if(dataMoney[k].length>max){
      max=dataMoney[k].length;
    }
    let input=app.element('input',{
      name:k,
      type:'number',
    });
    inputs.push(input);
  }
  for(let i=0;i<max;i++){
    let vals=[];
    for(let k in dataMoney){
      let v=dataMoney[k];
      if(v.hasOwnProperty(i)){
        let span=div('span',{
          'data-value':v[i],
          'data-key':k,
          'style':'color:'+(v[i]<0?'#b33':'#7b3')+';',
        }).text(v[i]).on('contextmenu',async function(){
          let yes=await app.confirm(
            'Delete this value?\n'
            +'\nkey: '+this.dataset.key
            +'\nvalue: '+this.dataset.value
          );
          if(!yes){return;}
          let key=this.dataset.key,
          value=parseInt(this.dataset.value,10),
          id=dataMoney[key].indexOf(value);
          if(id>=0){delete dataMoney[key][id];}
          dataMoney[key]=Object.values(dataMoney[key]);
          let load=app.loader(),
          res=await app.db.write(pathMoney,dataMoney);
          app.go(env.path());
        });
        vals.push(span);
      }else{
        vals.push('');
      }
    }
    let row=table.row.apply(table,vals);
    for(let iv in vals){
      row.childNodes[iv].classList.add('td-right');
    }
  }
  table.row.apply(table,inputs);
  let totalElement=Object.values(dataMoney).map(v=>{
    let totalValue=this.getTotal(v),
    span=div('span',{
      'style':'color:'+(totalValue<0?'#b33':'#591')+';',
    }).text(totalValue);
    return span;
  }),
  totalRow=table.row.apply(table,totalElement),
  totalValues=Object.values(dataMoney).map(v=>this.getTotal(v)),
  totalGrand=this.getTotal(totalValues),
  totalSpan=div('span',{
    'style':'color:'+(totalGrand<0?'#b33':'#591')+';',
  }).text(totalGrand),
  lower=table.row(button,'Grand Total',totalSpan);
  lower.childNodes[0].setAttribute('colspan','2');
  lower.childNodes[1].setAttribute('colspan','3');
  lower.childNodes[2].setAttribute('colspan','2');
  lower.childNodes[1].classList.add('td-right');
  lower.childNodes[2].classList.add('td-right');
  for(let iv in totalValues){
    totalRow.childNodes[iv].classList.add('td-right');
  }
  button.clickOn(async function(){
    for(let input of inputs){
      let key=input.name,
      value=parseInt(input.value,10);
      if(value){
        dataMoney[key].push(value);
      }
    }
    app.pre(dataMoney);
    let load=app.loader(),
    res=await app.db.write(pathMoney,dataMoney);
    app.go(env.path());
  });
};
/* get total */
this.getTotal=function(data){
  let total=0;
  for(let v of data){
    total+=v;
  }
  return total;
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


