/* gload
 , ~ gload class for client
 , authored by 9r3i
 , https://github.com/9r3i
 , started at december 30th 2017 (version 1.0.0)
 , continued at january 17th 2018 (version 2.0.0)
 */
function gload(host,limit){
  this.version='2.0.5';
  if(typeof host!=='string'){return false;}
  /* ~ common parameter:
     c = callback success
     e = callback error
     u = upload progress
     d = download progress
  */
  this.host=host;
  this.limit=typeof limit==='number'?parseInt(limit):30;
  /* file detail */
  this.__proto__.detail=function(f,c,e,u,d){
    return this.send('detail',[f],c,e,u,d);
  };
  /* server version */
  this.__proto__.version=function(c,e,u,d){
    return this.send('version',[],c,e,u,d);
  };
  /* download - method: GET
     f = full path of file name
     s = integer of reading speed (kb)
  */
  this.__proto__.download=function(f,s,c,e,u,d){
    var res=this.result,
         lp=this.host.match(/\?/)?'&':'?',
          q=this.downloadQuery(f,s,false,true);
    return this.stream(this.host+lp+'l='+q,function(r){
      return res(r,c,e);
    },null,false,u,d,null,e);
  };
  /* download query string
     f = full path of file name
     s = integer of reading speed (kb)
     t = bool of get thumbnail only
     d = bool of using download header
   */
  this.__proto__.downloadQuery=function(f,s,t,d){
    t=typeof t==='boolean'&&t===true?true:false;
    d=typeof d==='boolean'&&d===true?true:false;
    var q={k:this.key(),m:this.master(),f:f,s:parseInt(s),t:t,d:d};
    return btoa(JSON.stringify(q));
  };
  /* scan drives and directory
     t = array of drives or directories
  */
  this.__proto__.drives=function(t,c,e,u,d){
    return this.send('drives',[t],c,e,u,d);
  };
  /* scan directory
     t = target directory
     r = scan recusively
  */
  this.__proto__.scan=function(t,r,c,e,u,d){
    r=typeof r==='boolean'?r:false;
    return this.send('scan',[t,r],c,e,u,d);
  };
  /* newFile - create new file
     t = file name (full path)
  */
  this.__proto__.newFile=function(t,c,e,u,d){
    return this.send('newFile',[t],c,e,u,d);
  };
  /* newDir - create new directory
     t = directory name (full path)
  */
  this.__proto__.newDir=function(t,c,e,u,d){
    return this.send('newDir',[t],c,e,u,d);
  };
  /* delete
     t = target directory or file
  */
  this.__proto__.delete=function(t,c,e,u,d){
    return this.send('delete',[t],c,e,u,d);
  };
  /* copy
     s = source directory or file
     t = target directory or file
         if source file, target must be file too
         and if source directory, target must be directory too
  */
  this.__proto__.copy=function(s,t,c,e,u,d){
    return this.send('copy',[s,t],c,e,u,d);
  };
  /* rename
     s = source directory or file
     t = target directory or file
  */
  this.__proto__.rename=function(s,t,c,e,u,d){
    return this.send('rename',[s,t],c,e,u,d);
  };
  /* upload
    f = file resource
    t = full path target directory
  */
  this.__proto__.upload=function(f,t,c,e,u,d,p){
    var call=this.call;
    if(!f||!f.name){return call(e,['Error: Invalid resource.']);}
    var s=1024*256,p=p?p:0,fr=new FileReader();
    fr.onload=function(o){
      return new gload(host,limit).write(f.name,this.result,p,t,function(r){
        p+=s;if(p>=f.size){return call(c,['OK']);}
        return new gload(host).upload(f,t,c,e,u,d,p);
      },e,function(a){
        var q=(a.loaded/a.total*s)+p;
        a['gload']={loaded:Math.min(q,f.size),total:f.size};
        return call(u,[a]);
      },d);
    };fr.readAsBinaryString(f.slice(p,p+s));
  };
  /* write
    f = base name of file name
    s = string of content
    p = position
    t = full path target directory
  */
  this.__proto__.write=function(f,s,p,t,c,e,u,d){
    return this.send('write',[f,btoa(s),parseInt(p),t],c,e,u,d);
  };
  /* load
    f = full path file name
   */
  this.__proto__.load=function(f,c,e,u,d){
    return this.send('load',[f],c,e,u,d);
  };
  /* read
     f = full path file name
     p = position
     l = length
  */
  this.__proto__.read=function(f,p,l,c,e,u,d){
    var call=this.call;
    return this.send('read',[f,parseInt(p),parseInt(l)],function(r){
      return call(c,[atob(r)]);
    },e,u,d);
  };
  /* shellExec
     n = command line
     p = path of execution
  */
  this.__proto__.shellExec=function(n,p,c,e,u,d){
    return this.send('shellExec',[n,p],c,e,u,d);
  };
  /* send
     m = string of method
     a = array of arguments
  */
  this.__proto__.send=function(m,a,c,e,u,d){
    if(typeof m!=='string'||!Array.isArray(a)){
      return this.call(e,['Error: Invalid input.']);
    }var res=this.result;
    return this.stream(this.host,function(r){return res(r,c,e);},{
      k:this.key(),m:this.master(),a:btoa(m),
      b:btoa(JSON.stringify(a))
    },false,u,d,null,e);
  };
  /* result
     r = result
     c = success callback
     e = error callback
  */
  this.__proto__.result=function(r,c,e){
    return r.toString().match(/^error/ig)?this.call(e,[r]):this.call(c,[r]);
  };
  /* call
     fn = function name
     args = array of arguments
  */
  this.__proto__.call=function(fn,args){
    return typeof fn==='function'?fn.apply(fn,args):false;
  };
  /* generate gload key */
  this.__proto__.key=function(){
    return 'gl'+(Math.floor(new Date().getTime()/1000)+parseInt(this.limit)).toString(36);
  };
  /* get master key */
  this.__proto__.master=function(){
    return '6woZF5diTdOkj6aB0wYSEg==';
  };
  /* stream
    u  = url
    cb = callback
    dt = data form
    uf = is unformed (bool)
    ul = upload progress
    dl = download progress
    hd = header object
    rr = error callback
  */
  this.__proto__.stream=function(u,cb,dt,uf,ul,dl,hd,rr){
    var xmlhttp=false;
    if(window.XMLHttpRequest){
      xmlhttp=new XMLHttpRequest();
    }else{
      var xhf=[function(){return new ActiveXObject("Msxml2.XMLHTTP");},function(){return new ActiveXObject("Msxml3.XMLHTTP");},function(){return new ActiveXObject("Microsoft.XMLHTTP");}];
      for(var i=0;i<xhf.length;i++){try{xmlhttp=xhf[i]();}catch(e){continue;}break;}
    }
    if(!xmlhttp){return;}
    var m=dt?'POST':'GET';
    xmlhttp.open(m,u,true);
    this.uniform=function(dt){
      var ret=[];
      for(var d in dt){
        if(Array.isArray(dt[d])||(typeof dt[d]=='object'&&dt[d]!==null)){
          ret.push(this.uniform(dt[d]));
        }else{ret.push(encodeURIComponent(d)+"="+encodeURIComponent(dt[d]));}
      }return ret.join("&");
    };
    if(dt&&!uf){
      xmlhttp.setRequestHeader("Content-type","application/x-www-form-urlencoded");
      dt=this.uniform(dt);
    }
    if(hd&&typeof hd=='object'&&hd!=null){
      for(var i in hd){xmlhttp.setRequestHeader(i,hd[i]);}
    }
    xmlhttp.onreadystatechange=function(){
      var er=false;
      if(cb&&xmlhttp.readyState==4&&xmlhttp.status==200&&typeof xmlhttp.responseText==='string'){
        try{var res=JSON.parse(xmlhttp.responseText);}
        catch(e){var res=xmlhttp.responseText;}
        return typeof cb==='function'?cb(res):res;
      }else if(xmlhttp.readyState==4){
        if(xmlhttp.status==0){er='Error: No internet connection.';}
        else{er='Error: '+xmlhttp.status+' '+xmlhttp.statusText;}
      }else if(xmlhttp.readyState<4){
        /* console.log(xmlhttp.status+' '+xmlhttp.statusText); */
      }else{
        er='Error: '+xmlhttp.status+' '+xmlhttp.statusText;
      }if(er){return typeof rr==='function'?rr(er):typeof cb==='function'?cb(er):false;}
    };
    if(typeof ul==='function'){xmlhttp.upload.onprogress=ul;}
    if(typeof dl==='function'){xmlhttp.addEventListener("progress",dl,false);}
    xmlhttp.send(dt);
  };
}
