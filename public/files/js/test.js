

/**
let img=new Image;
img.src='http://127.0.0.1:9307/?generate=image&client_name='
  +encodeURIComponent('Abu Ayyub Al Anshary');
document.body.innerHTML='';
document.body.append(img);
//*/

/**/
(async function(){
  document.body.innerHTML='';
  let params=new URLSearchParams({
    
  }),
  search=params.toString();
  pro('loading...');
  let host='https://freeimage.host/api/1/upload?key=6d207e02198a847aa98d0a2a901485a5&format=json&source=',
  file='https://i.mdel.net/i/db/2023/8/2021924/2021924-500w.jpg',
  certBase='https://certificate-base.vercel.app/?generate=text&client_name=Abu%20Ayyub%20Al%20Anshary',
  //res=await fetch(certBase).then(r=>r.text()).catch(e=>'error:'+JSON.stringify(e));
  certHost='https://certificate-base.vercel.app/',
  //certHost='http://127.0.0.1:9307/',
  res=await certificateFetch(certHost,{
    generate:'text',
    client_name:'Abu Ayyub Al Anshary',
  });
  pro('loaded!');
  pro('size',res.length);
  div('img',{src:res,style:'max-width:100%;'}).appendTo(document.body);
  //pro(res);
})();


/* ===================[ fetch ]=================== */
async function certificateFetch(host='',data={}){
  let params=new URLSearchParams(data),
  search=params.toString(),
  url=host+'?'+search,
  res=await fetch(url).then(r=>r.text()).catch(e=>null);
  return res;
}

/* ===================[ basic ]=================== */
const BASIC={};

/* html pre dom -- table */
function proTable(data=[],header=[],style={}){
  data=Array.isArray(data)?data:[];
  header=Array.isArray(header)?header:[];
  let max=[],
  res=[];
  for(let head of header){
    max.push(head.length);
  }
  for(let row of data){
    row=Object.values(row);
    if(row.length!=header.length){continue;}
    for(let key in row){
      let column=row[key],
      mval=max[key];
      column=typeof column==='string'?column:JSON.stringify(column);
      max[key]=column.length>mval?column.length:mval;
    }
  }
  let dash='+',
  heading='|';
  for(let key in header){
    let head=header[key];
    dash+='-'.repeat(max[key]+2)+'+';
    heading+=' '+head.padEnd(max[key],' ')+' |';
  }
  res.push(dash);
  res.push(heading);
  res.push(dash);
  for(let row of data){
    row=Object.values(row);
    if(row.length!=header.length){continue;}
    let rdata='|';
    for(let key in row){
      let column=row[key],
      value=typeof column==='string'?column.padEnd(max[key],' ')
        :Number.isInteger(column)
          ?column.toString().padStart(max[key],' ')
          :JSON.stringify(column).padEnd(max[key],' ');
      rdata+=' '+value+' |';
    }
    res.push(rdata);
  }
  res.push(dash);
  let el=document.createElement('pre'),
  content=document.querySelector('.content');
  if(content){
    content.append(el);
  }else{
    document.body.append(el);
  }
  el.innerText=res.join('\n');
  el.style.border='1px solid #ccc';
  el.style.padding='5px';
  el.style.margin='5px';
  el.style.color='#555';
  el.style.whiteSpace='pre';
  el.style.wordBreak='keep-all';
  el.style.overflowX='auto';
  el.style.fontSize='13px';
  for(let key in style){
    el.style[key]=style[key];
  }
  return el;
}

/* html pre dom -- @require: likeJSON */
function pro(){
  let res=[];
  for(let s of arguments){
    res.push(typeof s==='string'?s:likeJSON(s,3));
  }
  let el=document.createElement('pre'),
  content=document.querySelector('.content');
  if(content){
    content.append(el);
  }else{
    document.body.append(el);
  }
  el.innerText=res.join(' -- ');
  el.style.border='1px solid #ccc';
  el.style.padding='5px';
  el.style.margin='5px';
  el.style.color='#555';
  el.style.whiteSpace='pre-wrap';
  el.style.wordBreak='break-all';
  el.style.fontSize='13px';
  return el;
}

/* sleep -- standalone */
function sleep(ms){
  return new Promise(resolve=>{
    setTimeout(resolve,ms);
  });
}

/* element creator -- standalone */
function div(name='div',attr={},children=[]){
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
  main.attr=attr;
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

/* parse object to json string -- standalone */
function likeJSON(obj,limit,space,pad){
  let rtext='';  
  space=space?parseInt(space,0xa):0x0;
  limit=limit?parseInt(limit,0xa):0x1;
  pad=pad?parseInt(pad,0xa):0x2;
  if((typeof obj==='object'&&obj!==null)
    ||Array.isArray(obj)){
    let start=Array.isArray(obj)?'[':'{',
        end=Array.isArray(obj)?']':'}';
    if(space==0x0){
      rtext+=(' ').repeat(pad*space)+''+start+'\r\n';
    }
    let len=0,counter=0;
    for(let i in obj){
      if(obj.hasOwnProperty(i)){len++;}
    }
    for(let i in obj){
      counter++;
      let comma=counter<len?',':'',e=obj[i],espace=space+2;
      if((typeof e==='object'&&e!==null)
        ||Array.isArray(e)){
        let estart=Array.isArray(e)?'[':'{',
            eend=Array.isArray(e)?']':'}',
            k=start==='{'?'"'+i+'": ':'';
        rtext+=(' ').repeat(pad*espace)+''+k+estart+'\r\n';
        if((espace/2)<limit){
          rtext+=likeJSON(e,limit,espace,pad);
        }else{
          rtext+=(' ').repeat(pad*(espace+2))
            +'[***LIMITED:'+limit+'***]\r\n';
        }
        rtext+=(' ').repeat(pad*espace)+''+eend+comma+'\r\n';
      }else if(typeof e==='string'||typeof e==='number'){
        let k=typeof e==='number'?e.toString():JSON.stringify(e);
        i=start==='{'?'"'+i+'": ':'';
        rtext+=(' ').repeat(pad*espace)+''+i+k+comma+'\r\n';
      }else if(typeof e==='boolean'){
        let k=e===true?'true':'false';
        i=start==='{'?'"'+i+'": ':'';
        rtext+=(' ').repeat(pad*espace)+''+i+k+comma+'\r\n';
      }else if(e===null){
        i=start==='{'?'"'+i+'": ':'';
        rtext+=(' ').repeat(pad*espace)+''+i+'null'+comma+'\r\n';
      }else{
        let k='"['+(typeof e)+']"';
        i=start==='{'?'"'+i+'" : ':'';
        rtext+=(' ').repeat(pad*espace)+''+i+k+comma+'\r\n';
      }
    }
    if(space==0){
      rtext+=(' ').repeat(pad*space)+''+end+'\r\n';
    }
  }else if(typeof obj==='string'){
    rtext+=(' ').repeat(pad*space)+'"'+obj+'"\r\n';
  }else if(typeof obj==='number'){
    rtext+=(' ').repeat(pad*space)+''+obj.toString()+'\r\n';
  }else if(typeof obj==='boolean'){
    rtext+=(' ').repeat(pad*space)+''+(obj===true
      ?'true':'false')+'\r\n';
  }else if(obj===null){
    rtext+=(' ').repeat(pad*space)+'null\r\n';
  }else{
    rtext+=(' ').repeat(pad*space)+'"['+(typeof obj)+']"\r\n';
  }return rtext;
};

/* to jakarta timezone */
function toJakarta(utcDate=Date.now()){
  return new Intl.DateTimeFormat('en-US',{
    timeZone: 'Asia/Jakarta',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(new Date(utcDate));
}
