/**
 * explorer.js
 * ~ explorer of 9r3i (second release)
 * ~ first release in deema
 * authored by 9r3i
 * https://github.com/9r3i
 * started at january 13th 2018 (initial version 2.0.0)
 * require:
 * - header.js - version 1.5.1 or greater
 * - events.js - version 1.0.0 or greater
 * - rcd.js - version 1.0.0 or greater
 * - gload.js - version 2.0.0 or greater
 * - gload.php - version 2.0.0 or greater (for local server)
 * - add ini get - version 2.2.0 (?ini=test) for explorer.test.ini
 * upgrade:
 * - version 2.3.0 - fixed bugs
 * - version 2.3.1 - dom problem
 * - version 2.3.2 - mia migration and adjustment - 261215
 */
var W,D,WINDOW_EVENTS,RCD,
/* ini setup */
EXPLORER_VERSION='2.3.2',
INI=null,
DRIVES=null,
ICONS=null,
DOTTED=false,
RIGHT_CLICK_ENABLE=false,
SHARED_HEIGHT=0,
SHARED_WIDTH=0,
SHARED_WINDOW=70,
GLOAD_URL=null,
GL_LIMIT=30,
GL=null,
OPEN_IN_SYSTEM=false,
/* local setup */
RIGHT_CLICK_MP=null,
RIGHT_CLICK_CM=null,
SCANNING=false,
XPL=null,
DIRLIST_DBL=false,
EXPLORED=null,
EXPLORED_FULL=null,
DIALOG_MOVING=null,
CURRENT_DIR=null,
CURRENT_LIST=null,
EXPLORER_SORT=null,
CLIPBOARD=null,
SELECTED=null,
/* context menu - mapping */
RIGHT_CLICK_MENU={
  global:{},
  drive:{},
  content:{},
  content_blank:{},
  navigator:{},
  navigator_blank:{},
  dialog:{},
},
/* right click menu data */
RCM={
  reload:{name:'Refresh',title:'Refresh',icon:'refresh',href:RCHref('refresh')},
  separator:{separator:true},
  cut:{name:'Cut',title:'Cut',icon:'cut',href:RCHref('cutToCB')},
  copy:{name:'Copy',title:'Copy',icon:'copy',href:RCHref('copyToCB')},
  paste:{name:'Paste',title:'Paste',icon:'paste',href:RCHref('pasteCB')},
  delete:{name:'Delete',title:'Delete',icon:'trash',href:RCHref('deleteTrash')},
  rename:{name:'Rename',title:'Rename',icon:'edit',href:RCHref('renameFile')},
  edit:{name:'Edit',title:'Edit',icon:'pencil',href:RCHref('editFile')},
  close:{name:'Close',title:'Close',icon:'times-circle',href:RCHref('closeDialog')},
  editFileSave:{name:'Save',title:'Save',icon:'save',href:RCHref('editFileSave')},
  download:{name:'Download',title:'Download',icon:'download',href:RCHref('fileDownload')},
  terminal:{name:'Terminal',title:'Terminal',icon:'terminal',href:RCHref('terminal')},
  selectAll:{name:'Select All',title:'Select All',icon:'list',href:RCHref('selectAll')},
  openWith:{name:'Open with ...',title:'Open with ...',icon:'share',href:'#',child:[
    {name:'X-Text',title:'Explorer Text',icon:'file-text-o',href:RCHref('openWith',['explorerText'])},
    {name:'X-Image',title:'Explorer Image',icon:'image',href:RCHref('openWith',['explorerImage'])},
    {name:'X-Audio',title:'Explorer Audio',icon:'music',href:RCHref('openWith',['explorerAudio'])},
    {name:'X-Video',title:'Explorer Video',icon:'film',href:RCHref('openWith',['explorerVideo'])},
    {name:'X-Frame',title:'Explorer Frame',icon:'code',href:RCHref('openWith',['exploreriFrame'])},
  ]},
  newList:{name:'New',title:'New',icon:'plus',href:'#',child:[
    {name:'File',title:'File',icon:'file-o',href:RCHref('newFile')},
    {name:'Directory',title:'Directory',icon:'folder-o',href:RCHref('newDirectory')},
    {name:'Upload',title:'Upload',icon:'upload',href:RCHref('newUpload')},
  ]},
  camera:{name:'Camera',title:'Camera',icon:'camera',href:'#',child:[
    {name:'Camera',title:'Camera',icon:'camera',href:'#'},
    {name:'Camera',title:'Camera',icon:'camera',href:'#',child:[
      {name:'Camera',title:'Camera',icon:'camera',href:'#'},
      {name:'Camera',title:'Camera',icon:'camera',href:'#',child:[
        {name:'Camera',title:'Camera',icon:'camera',href:'#'},
        {name:'Camera',title:'Camera',icon:'camera',href:'#'},
        {name:'Camera',title:'Camera',icon:'camera',href:'#'},
      ]},
      {name:'Camera',title:'Camera',icon:'camera',href:'#'},
    ]},
    {name:'Camera',title:'Camera',icon:'camera',href:'#'},
  ]},
  sort:{name:'Sort By',title:'Sort By',icon:'sort',href:'#',child:[
    {name:'Name Asc',title:'Name Asc',icon:'sort-alpha-asc',href:RCHref('sortBy',['name',false])},
    {name:'Name Desc',title:'Name Desc',icon:'sort-alpha-desc',href:RCHref('sortBy',['name',true])},
    {name:'Size Asc',title:'Size Asc',icon:'sort-numeric-asc',href:RCHref('sortBy',['size',false])},
    {name:'Size Desc',title:'Size Desc',icon:'sort-numeric-desc',href:RCHref('sortBy',['size',true])},
    {name:'Modified Asc',title:'Modified Asc',icon:'sort-amount-asc',href:RCHref('sortBy',['modified',false])},
    {name:'Modified Desc',title:'Modified Desc',icon:'sort-amount-desc',href:RCHref('sortBy',['modified',true])},
    {name:'Default Asc',title:'Default Asc',icon:'sort-alpha-asc',href:RCHref('sortBy',['index',false])},
    {name:'Default Desc',title:'Default Desc',icon:'sort-alpha-desc',href:RCHref('sortBy',['index',true])}
  ]},
  grid:(parseInt(getCookie('explorer-grid'))
    ?{name:'List View',title:'List View',icon:'list',href:RCHref('setGrid')}
    :{name:'Grid View',title:'Grid View',icon:'th',href:RCHref('setGrid')}
  ),
};

/* setup right click menu */
/* global */
RIGHT_CLICK_MENU.global['reload']=RCM.reload;
RIGHT_CLICK_MENU.global['terminal']=RCM.terminal;
RIGHT_CLICK_MENU.global['camera']=RCM.camera;

/* drive */
RIGHT_CLICK_MENU.drive['reload']=RCM.reload;

/* content */
RIGHT_CLICK_MENU.content['reload']=RCM.reload;
RIGHT_CLICK_MENU.content['edit']=RCM.edit;
RIGHT_CLICK_MENU.content['download']=RCM.download;
RIGHT_CLICK_MENU.content['separator1']=RCM.separator;
RIGHT_CLICK_MENU.content['grid']=RCM.grid;
RIGHT_CLICK_MENU.content['sort']=RCM.sort;
RIGHT_CLICK_MENU.content['new']=RCM.newList;
RIGHT_CLICK_MENU.content['openWith']=RCM.openWith;
RIGHT_CLICK_MENU.content['separator2']=RCM.separator;
RIGHT_CLICK_MENU.content['selectAll']=RCM.selectAll;
RIGHT_CLICK_MENU.content['cut']=RCM.cut;
RIGHT_CLICK_MENU.content['copy']=RCM.copy;
RIGHT_CLICK_MENU.content['paste']=null;
RIGHT_CLICK_MENU.content['separator3']=RCM.separator;
RIGHT_CLICK_MENU.content['delete']=RCM.delete;
RIGHT_CLICK_MENU.content['rename']=RCM.rename;

/* content blank */
RIGHT_CLICK_MENU.content_blank['reload']=RCM.reload;
RIGHT_CLICK_MENU.content_blank['terminal']=RCM.terminal;
RIGHT_CLICK_MENU.content_blank['separator1']=RCM.separator;
RIGHT_CLICK_MENU.content_blank['grid']=RCM.grid;
RIGHT_CLICK_MENU.content_blank['sort']=RCM.sort;
RIGHT_CLICK_MENU.content_blank['new']=RCM.newList;
RIGHT_CLICK_MENU.content_blank['separator3']=RCM.separator;
RIGHT_CLICK_MENU.content_blank['selectAll']=RCM.selectAll;
RIGHT_CLICK_MENU.content_blank['separator2']=null;
RIGHT_CLICK_MENU.content_blank['paste']=null;

/* navigator */
RIGHT_CLICK_MENU.navigator['reload']=RCM.reload;
RIGHT_CLICK_MENU.navigator['separator1']=RCM.separator;
RIGHT_CLICK_MENU.navigator['cut']=RCM.cut;
RIGHT_CLICK_MENU.navigator['copy']=RCM.copy;
RIGHT_CLICK_MENU.navigator['paste']=null;
RIGHT_CLICK_MENU.navigator['separator2']=RCM.separator;
RIGHT_CLICK_MENU.navigator['delete']=RCM.delete;
RIGHT_CLICK_MENU.navigator['rename']=RCM.rename;

/* navigator blank */
RIGHT_CLICK_MENU.navigator_blank['reload']=RCM.reload;

/* dialog */
RIGHT_CLICK_MENU.dialog['close']=RCM.close;

/* explorer main initalizing */
function explorerInit(){
  document.body.innerHTML='<div id="explorer"></div>';
  var inifile=false,
      iniget=location.search.substr(1).split('&')[0];
  if(iniget.substr(0,4)=='ini='){
    inifile=iniget.substr(4);
  }return initBase(inifile);
}

/* initial base, gathering information from explorer.ini as config file */
function initBase(inifile){
  inifile=typeof inifile==='string'
    ?'explorer.'+inifile+'.ini':'explorer.ini';
  return parse_ini_file(inifile,function(r){
    if(!r.core){return splash('Error: Invalid explorer.ini configuration.');}
    INI=r;
    ICONS=r.icons?r.icons:{};
    SHARED_WINDOW=sharedWindow(r.core.shared_window);
    DOTTED=parseInt(r.core.dotted)==0||r.core.dotted=='false'?false:true;
    RIGHT_CLICK_ENABLE=parseInt(r.core.enable_rc)==0||r.core.enable_rc=='false'?false:true;
    SHARED_HEIGHT=r.core.shared_height?parseInt(r.core.shared_height):0;
    SHARED_WIDTH=r.core.shared_width?parseInt(r.core.shared_width):0;
    GLOAD_URL=r.core.gl_url?r.core.gl_url:'';
    GL_LIMIT=r.core.gl_limit?parseInt(r.core.gl_limit):30;
    GL=new gload(GLOAD_URL,GL_LIMIT);
    OPEN_IN_SYSTEM=parseInt(r.core.open_in_system)==0||r.core.open_in_system=='false'?false:true;
    return initPrepare();
  });
}
/* initila prepare */
function initPrepare(){
  XPL=gebi('explorer');
  if(!XPL){return splash('Error: Failed to get explorer element.');}
  XPL.oncontextmenu=function(event){
    if(!RIGHT_CLICK_ENABLE){return;}
    var mp=getMaxParent(event.target);
    if(!mp){return;}
    /* --- */ console.log(mp,event); //*/
    RIGHT_CLICK_MP=mp;
    var dli='global';
    if(mp.parent=='explorer_content'&&CURRENT_DIR){
      if(CURRENT_DIR==':root'){dli=mp.data?'drive':'global';}
      else{dli=mp.data?'content':'content_blank';}
    }else if(mp.parent=='explorer_navigator'){
      dli=mp.data?'navigator':'navigator_blank';
    }else if(mp.parent=='explorer-dialog'){
      dli='dialog';
    }RIGHT_CLICK_CM=dli;
    explorerRC(event,RIGHT_CLICK_MENU[dli],mp);
    var e=event||window.event;
    e.preventDefault&&e.preventDefault();
    e.stopPropagation&&e.stopPropagation();
    e.cancelBubble=true;
    e.returnValue=false;
    addSelectedRC();
    return false;
  };
  XPL.onclick=function(e){
    var el=gebi('explorer_rc');
    if(el){el.parentElement.removeChild(el);}
    removeSelectedRC();
    contentSelector(e);
  };
  XPL.innerHTML='<table class="explorer-table" cellpadding="0" cellspacing="0" border="0" '
    +'id="explorer-table"><tbody><tr>'
    +'<td id="tleft" rowspan="2"><div id="explorer_navigator"></div></td>'
    +'<td id="tcenter" rowspan="2"></td>'
    +'<td id="tnav" rowspan="1"></td>'
    +'</tr>'
    +'<tr><td id="tright"><div id="explorer_content"></div></td>'
    +'</tr></tbody></table>';
  tableReposition();
  /* --- center-tab --- *
  var tl=gebi('tleft'),tr=gebi('tright'),tc=gebi('tcenter'),tn=gebi('tnav');
  if(tc&&tl&&tr){tc.onclick=function(e){
    if(tr.style.width==(SHARED_WINDOW-SHARED_WIDTH)+'px'){
      tr.style.width=(W.innerWidth-SHARED_WINDOW-SHARED_WIDTH-20)+'px';
      tr.style.minWidth=(W.innerWidth-SHARED_WINDOW-SHARED_WIDTH-20)+'px';
      tr.style.maxWidth=(W.innerWidth-SHARED_WINDOW-SHARED_WIDTH-20)+'px';
      tl.style.width=(SHARED_WINDOW-SHARED_WIDTH)+'px';
      tl.style.minWidth=(SHARED_WINDOW-SHARED_WIDTH)+'px';
      tl.style.maxWidth=(SHARED_WINDOW-SHARED_WIDTH)+'px';
      tn.style.width=(W.innerWidth-SHARED_WINDOW-SHARED_WIDTH-20)+'px';
      tn.style.minWidth=(W.innerWidth-SHARED_WINDOW-SHARED_WIDTH-20)+'px';
      tn.style.maxWidth=(W.innerWidth-SHARED_WINDOW-SHARED_WIDTH-20)+'px';
    }else{
      tl.style.width=(W.innerWidth-SHARED_WINDOW-SHARED_WIDTH-20)+'px';
      tl.style.minWidth=(W.innerWidth-SHARED_WINDOW-SHARED_WIDTH-20)+'px';
      tl.style.maxWidth=(W.innerWidth-SHARED_WINDOW-SHARED_WIDTH-20)+'px';
      tr.style.width=(SHARED_WINDOW-SHARED_WIDTH)+'px';
      tr.style.minWidth=(SHARED_WINDOW-SHARED_WIDTH)+'px';
      tr.style.maxWidth=(SHARED_WINDOW-SHARED_WIDTH)+'px';
      tn.style.width=(SHARED_WINDOW-SHARED_WIDTH)+'px';
      tn.style.minWidth=(SHARED_WINDOW-SHARED_WIDTH)+'px';
      tn.style.maxWidth=(SHARED_WINDOW-SHARED_WIDTH)+'px';
    }setCookie('explorer-column',tr.style.width==(SHARED_WINDOW-SHARED_WIDTH)+'px'?'false':'true');
  };}//*/
  WINDOW_EVENTS.execAll();
  WINDOW_EVENTS.onresize.push(function(){
    tableReposition();
    navUListClean();
    var ev=gebi('explorer-video');
    var logo=gebi('audio-logo');
    if(logo&&ev){
      logo.style.maxHeight=(W.innerHeight-SHARED_HEIGHT-155)+'px';
      ev.style.maxHeight=(W.innerHeight-SHARED_HEIGHT-155)+'px';
    }
  });
  if(W.hasOwnProperty('ontouchstart')){
    WINDOW_EVENTS.ontouchstart.push(centerTabDown);
    WINDOW_EVENTS.ontouchend.push(centerTabUp);
    WINDOW_EVENTS.ontouchmove.push(centerTabMove);
  }else{
    WINDOW_EVENTS.onmousedown.push(centerTabDown);
    WINDOW_EVENTS.onmouseup.push(centerTabUp);
    WINDOW_EVENTS.onmousemove.push(centerTabMove);
  }
  WINDOW_EVENTS.onkeyup.push(function(e){
    var dial=gebi('explorer-dialog');
    if(e.ctrlKey&&e.keyCode==65&&!dial){
      return selectAll();
    }else if(e.ctrlKey&&e.keyCode==67&&Array.isArray(SELECTED)&&!dial){
      return copyToCB();
    }else if(e.ctrlKey&&e.keyCode==88&&Array.isArray(SELECTED)&&!dial){
      return cutToCB();
    }else if(e.ctrlKey&&e.keyCode==86&&CLIPBOARD&&!dial){
      return pasteCB();
    }else if(e.keyCode==46&&Array.isArray(SELECTED)&&!dial){
      return deleteTrash();
    }
    
    //console.log(e.keyCode,e);
  });
  /* load apps */
  if(INI.core.apps_dir&&INI.apps){
    RIGHT_CLICK_MENU.content.openWith.child['separator1']={separator:true};
    var appdata=[];
    for(var i in INI.apps){
      load_script(INI.core.apps_dir+'/'+i+'/'+i+'.js');
      appdata.push({ns:i,name:INI.apps[i]});
    }
    /* load to right-click openWith */
    addAppToOpenWith(appdata);
  }
  /* run desktop */
  return desktop();
}
/* get maximum parent element (recursively) helper for initPrepare
   p = object node of element to be search for
   s = object of data, generated by itself
 */
function getMaxParent(p,s){
  if(p==D.body){return false;}
  var a=['explorer','explorer_navigator','tnav','explorer_content','explorer-dialog'];
  s=s?s:{data:null,parent:null,chain:[]};
  if(p.parentElement){
    s.chain.push(p);
    var d=p.getAttribute('data-file');
    if(d&&!s.data){s.data=d;}
  }
  if(p.id&&a.indexOf(p.id)>=0){
    s.parent=p.id;
    return s;
  }return getMaxParent(p.parentElement,s);
}
/* calculate shared window in percent,
   - between left table (navigator) and rigth table (content and navigation tab)
   n = number of shared window percent
 */
function sharedWindow(n){
  return n.toString().match(/^\d+$/g)?Math.floor(parseInt(n)/100*(W.innerWidth)):70;
}
/* reposition main table on resize and at the strating */
function tableReposition(){
  SHARED_WINDOW=SHARED_WINDOW?SHARED_WINDOW:sharedWindow(INI.core.shared_window);
  if(!XPL){return splash('Error: Failed to get explorer element.');}
  XPL.style.height=(W.innerHeight-SHARED_HEIGHT)+'px';
  XPL.style.width=(W.innerWidth-SHARED_WIDTH)+'px';
  var els=['explorer_content','explorer_navigator','explorer-table','tleft','tright','tcenter','tnav'];
  var ec=getCookie('explorer-column');
  ec=ec=='true'||ec=='false'?ec:'true';
  var tnav_height=24,tnav_pad=tnav_height+11;
  for(var i in els){
    var el=gebi(els[i]);
    if(!el){continue;}
    /* height */
    if(els[i]=='tnav'){
      el.style.height=tnav_height+'px';
      el.style.minHeight=tnav_height+'px';
      el.style.maxHeight=tnav_height+'px';
    }else if(els[i]=='tright'||els[i]=='explorer_content'){
      el.style.height=(W.innerHeight-SHARED_HEIGHT-tnav_pad)+'px';
      el.style.minHeight=(W.innerHeight-SHARED_HEIGHT-tnav_pad)+'px';
      el.style.maxHeight=(W.innerHeight-SHARED_HEIGHT-tnav_pad)+'px';
    }else{
      el.style.height=(W.innerHeight-SHARED_HEIGHT)+'px';
      el.style.minHeight=(W.innerHeight-SHARED_HEIGHT)+'px';
      el.style.maxHeight=(W.innerHeight-SHARED_HEIGHT)+'px';
    }
    /* width */
    if(els[i]=='explorer-table'){
      el.style.width=(W.innerWidth-SHARED_WIDTH)+'px';
      el.style.minWidth=(W.innerWidth-SHARED_WIDTH)+'px';
      el.style.maxWidth=(W.innerWidth-SHARED_WIDTH)+'px';
    }else if((els[i]=='tleft'&&ec=='false')
      ||(els[i]=='tright'&&ec=='true')
      ||(els[i]=='tnav'&&ec=='true')){
      el.style.width=(W.innerWidth-SHARED_WINDOW-SHARED_WIDTH-20)+'px';
      el.style.minWidth=(W.innerWidth-SHARED_WINDOW-SHARED_WIDTH-20)+'px';
      el.style.maxWidth=(W.innerWidth-SHARED_WINDOW-SHARED_WIDTH-20)+'px';
    }else if((els[i]=='tleft'&&ec=='true')
      ||(els[i]=='tright'&&ec=='false')
      ||(els[i]=='tnav'&&ec=='false')){
      el.style.width=(SHARED_WINDOW-SHARED_WIDTH)+'px';
      el.style.minWidth=(SHARED_WINDOW-SHARED_WIDTH)+'px';
      el.style.maxWidth=(SHARED_WINDOW-SHARED_WIDTH)+'px';
    }
  }
}
/* response of right-click event (oncontextmenu)
   e    = object event of right-click event on contextmenu event
   menu = object of right-click menu
 */
function explorerRC(e,menu){
  if(!e.clientX){return splash('Error: Invalid RC input.');}
  if(!menu){return splash('Error: Invalid RC menu.');}
  var id='explorer_rc';
  var el=gebi(id);
  if(el){el.parentElement.removeChild(el);}
  var el=ce('div');
  el.id=id;
  var ul=explorerRCMenu(menu);
  if(!ul){return splash('Error: Failed to parse menu.');}
  el.appendChild(ul);
  D.body.appendChild(el);
  var tw=el.offsetWidth,th=el.offsetHeight,iw=W.innerWidth,ih=W.innerHeight;
  var top=(e.clientY+th)>ih?ih-th-5:e.clientY;
  var left=(e.clientX+tw)>iw?iw-tw-5:e.clientX;
  el.style.top=top+'px';
  el.style.left=left+'px';
  el.style.opacity=1;
  return el;
}
/* generate right-click menu list recursively - helper for explorerRC
   menu = object of right-click menu
 */
function explorerRCMenu(menu){
  if(typeof menu!=='object'||menu===null){return false;}
  var ul=ce('ul');
  for(var i in menu){
    if(!menu[i]){continue;}
    if(menu[i].separator){
      var li=ce('li');
      li.classList.add('separator');
      ul.appendChild(li);
      continue;
    }
    if(!menu[i].name||!menu[i].icon||!menu[i].title||!menu[i].href){continue;}
    var li=ce('li');
    li.classList.add('explorer-rc-li');
    li.title=menu[i].title;
    li.dataset.href=menu[i].href;
    var di=ce('div');
    di.classList.add('icon');
    di.innerHTML='<i class="fa fa-'+menu[i].icon+'"></i>';
    li.appendChild(di);
    var dn=ce('div');
    dn.classList.add('name');
    dn.innerText=menu[i].name;
    li.appendChild(dn);
    if(menu[i].child){
      var dii=ce('div');
      dii.classList.add('icon');
      dii.innerHTML='<i class="fa fa-caret-right"></i>';
      li.appendChild(dii);
      var liul=explorerRCMenu(menu[i].child);
      if(liul){li.appendChild(liul);}
    }ul.appendChild(li);
    li.onmouseover=function(e){
      if(!this.children[3]){return false;}
      var lul=this.children[3];
      return explorerRCReposition(lul);
    };
    li.onclick=function(e){
      var href=this.dataset.href;
      if(typeof href==='string'&&href=='#'){
        if(!this.children[3]){return false;}
        var lul=this.children[3];
        return explorerRCReposition(lul);
      }
      var rc=gebi('explorer_rc');
      if(rc){rc.parentElement.removeChild(rc);}
      if(!href){return splash('Error: Invalid href input.');}
      var data=false;
      try{data=JSON.parse(atob(href));}catch(e){}
      if(!data||!data.fn||!data.args){return splash('Error: Invalid href data.');}
      if(typeof data.fn!=='string'){return splash('Error: Invalid function name.');}
      if(!W.hasOwnProperty(data.fn)){return splash('Error: Function is not available.');}
      return W[data.fn].apply(data.fn,data.args);
    };
  }return ul;
}
/* reposition child of right-click menu - helper for explorerRCMenu
   lul = object node of element of menu
 */
function explorerRCReposition(lul){
  if(!lul||lul.getAttribute('reposition')){return false;}
  var rc=gebi('explorer_rc');
  var pl=0,pt=0,ph=0,pw=0,pr=0,lupt=0;
  var pp=explorerRCParentPosition(lul);
  if(pp){pl=pp.left;pt=pp.top;ph=pp.height;pw=pp.width,pr=pp.rescursive,lupt=pp.lupt;}
  var ll=lul.offsetLeft,
      lt=lul.offsetTop,
      lh=lul.offsetHeight,
      lw=lul.offsetWidth,
      rw=rc.offsetWidth,
      rt=rc.offsetTop,
      rl=rc.offsetLeft,
      iw=W.innerWidth,
      ih=W.innerHeight;
  var pw=lul.parentElement.parentElement.offsetWidth;
  var st=lh+rt+lupt,sl=rl+pl+pw+lw;
  var top=st<ih-10?pt+10:lt-(st-ih)-10;
  /* testing script top *
  console.log({
    lupt:lupt,
    st:st,
    top:top,
    ih:ih,
    lh:lh,
    lt:lt,
    rt:rt,
    pt:pt,
    ph:ph,
  });//*/
  //var left=sl<iw-10?pw-23:-lw+23;
  var left=sl<iw-10?pw-23:-lw+23;
  var rleft=left;
  left=rl+left>0?left:-rl;
  /* testing script left *
  console.log({
    used:sl<iw-10?'pw':'lw',
    rleft:rleft,
    left:left,
    sl:sl,
    iw:iw,
    lw:lw,
    ll:ll,
    rl:rl,
    pw:pw,
    pl:pl,
  });//*/
  lul.style.top=top+'px';
  lul.style.left=left+'px';
  lul.setAttribute('reposition','true');
}
/* get parent position of right-click menu - helper for explorerRCReposition
   lul = object node of element of menu ul (child)
 */
function explorerRCParentPosition(lul){
  var rc=gebi('explorer_rc');
  var res={left:0,top:0,height:0,width:0,rescursive:0,lupt:0};
  if(lul&&lul.parentNode&&lul.parentNode.parentNode){
    var pp=lul.parentNode.parentNode;
    if(pp.nodeName.toLowerCase()!=='ul'){return res;}
    res.left=pp.offsetLeft;
    res.top=pp.offsetTop;
    res.height=pp.offsetHeight;
    res.width=pp.offsetWidth;
    res.rescursive=1;
    res.lupt=lul.parentNode!==rc?lul.parentNode.offsetTop:0;
    res.lupt+=res.top;
    if(pp.parentNode!==rc){
      var pps=explorerRCParentPosition(pp);
      res.left+=pps.left;
      res.top+=pps.top;
      res.height+=pps.height;
      res.width+=pps.width;
      res.rescursive+=pps.rescursive;
      res.lupt+=pps.lupt;
    }
  }return res;
}
/* generate right-click href
   fn   = string of function name, use # as void href
   args = array of arguments of the function
 */
function RCHref(fn,args){
  if(typeof fn!=='string'){return false;}
  args=Array.isArray(args)?args:[];
  return btoa(JSON.stringify({fn:fn,args:args}));
}
/* tnav ulist float */
function navFloatList(str,ps){
  str=typeof str==='string'?str:'';
  navFloatListRemove();
  var nfl=ce('div');
  nfl.id='nav-float-list';
  nfl.innerHTML=str;
  XPL.appendChild(nfl);
  var tl=gebi('tleft');
  var left=tl?tl.offsetWidth:30;
  left+=ps?ps.offsetLeft:0;
  left+=25;
  if(left+nfl.offsetWidth>XPL.offsetWidth){
    left=XPL.offsetWidth-nfl.offsetWidth;
  }nfl.style.left=left+'px';
}
/* tnav ulist float */
function navFloatListRemove(){
  var nfl=gebi('nav-float-list');
  if(nfl){nfl.parentElement.removeChild(nfl);}
  return true;
}
/* build navigation ulist of directory
   d = string of directory path (fullpath)
 */
function navUList(d){
  if(!EXPLORED[d]){return splash('Error: Failed to find explored directory '+d+'.');}
  var el=gebi('ulist-'+d);
  if(!el){return splash('Error: Failed to get element '+d+'.');}
  var dp=el.parentElement;
  if(el.innerHTML!=''){
    dp.classList.remove('explorer-dlist-selected');
    dp.classList.add('explorer-dlist');
    el.classList.remove('explorer-ulist-selected');
    el.classList.add('explorer-ulist');
    el.innerHTML='';
    navFloatListRemove();
    return;
  }navUListClean();
  var html='',ed=EXPLORED[d],dn=d.substr(-1)=='/'?d.substr(0,(d.length-1)):d;
  for(var i in ed){
    html+='<li onclick="dirListRebuild(\''+dn+'/'+ed[i]+'\')">'+ed[i]+'</li>';
  }el.innerHTML=html;
  el.classList.remove('explorer-ulist');
  el.classList.add('explorer-ulist-selected');
  dp.classList.remove('explorer-dlist');
  dp.classList.add('explorer-dlist-selected');
  navFloatList(html,dp.previousSibling);
}
/* clean ulist selected in navigation tab */
function navUListClean(){
  navFloatListRemove();
  var uls=gebcn('explorer-ulist-selected');
  if(uls){var i=uls.length;while(i--){
    uls[i].innerHTML='';
    uls[i].classList.add('explorer-ulist');
    uls[i].classList.remove('explorer-ulist-selected');
  }}
}
/* print directory content after scanned by dirList
   r = object of directory content
   d = string of directory path (fullpath)
 */
function dirContent(r,d){
  if(typeof r!=='object'||r===null){return splash('Error: Directory content is not valid.');}
  var cn=gebi('tnav');
  if(!cn){return splash('Failed to get content navigation element.');}
  cn.style.width=(W.innerWidth-SHARED_WINDOW-SHARED_WIDTH-20)+'px';
  var ds=d.split('/'),dn=[],sn=[];
  for(var i in ds){
    sn.push(ds[i]);
    var dnn=sn.join('/')==''?'/':sn.join('/');
    var lid='<a href="javascript:navUList(\''+dnn+'\')">'
      +'<i class="fa fa-caret-right"></i></a>'
      +'<div class="explorer-dlist"><ul class="explorer-ulist" '
      +'id="ulist-'+dnn+'"></ul></div>';
    if(ds[i]==''&&dn.length==0){
      dn.push('<a href="javascript:dirListRebuild(\'/\');">root</a>');
      dn.push(lid);
      continue;
    }var tn=DRIVES[ds[i]]?DRIVES[ds[i]]:ds[i];
    if(DRIVES[sn.join('/')]){
      tn=DRIVES[sn.join('/')];dn=[];
    }dn.push('<a href="javascript:dirListRebuild(\''+sn.join('/')+'\');">'+tn+'</a>');
    if(EXPLORED[dnn]&&EXPLORED[dnn].length>0){dn.push(lid);}
  }
  cn.innerHTML='<a href="javascript:desktop()" class="nav-desktop">'
    +'<i class="fa fa-laptop"></i></a>'
    +dn.join('');
  var cb=gebi('explorer_content');
  if(!cb){return splash('Failed to get content body element.');}
  var exgrid=parseInt(getCookie('explorer-grid'))?true:false;
  var html='<div class="row-padding"></div>',
    htmlFile='',dnl=d.substr(-1)=='/'?d.substr(0,(d.length-1)):d;
  for(var i in r){
    if(typeof r[i]=='string'){
      var rit={
        name:r[i],path:dnl+'/',fullpath:dnl+'/'+r[i],
        size:0,extension:'',type:'link',mime:'link',
        modified:1491712645,created:1491458162,permission:'0000'
      };r[i]=rit;
    }
    if(!DOTTED&&r[i].name.match(/^\./ig)){continue;}
    var icon=r[i].extension&&r[i].type=='file'&&ICONS[r[i].extension]?ICONS[r[i].extension]:'file-o';
    var itype=r[i].type=='dir'?'folder':r[i].type=='link'?'link':icon;
    var ffn=addslashes(dnl+'/'+r[i].name);
    var title='Name: '+r[i].name
           +'\nSize: '+filesize_format_kb(r[i].size)
           +'\nType: '+r[i].mime
           +'\nModified: '+modifiedTime(r[i].modified);
    var iclick=r[i].type=='dir'
      ?'onclick="dirListD(\''+ffn+'\');"'
      :'onclick="openFileD(\''+ffn+'\',\''+r[i].extension+'\','+parseInt(r[i].size)+')"';
    var htc='<div class="'+(exgrid?'grid':'row')+'" '+iclick+' '
      +'title="'+title+'" '
      +'data-file="'+r[i].fullpath+'" '
      +'data-index="'+i+'" '
      +'data-type="'+r[i].type+'" '
      +'data-size="'+r[i].size+'" '
      +'data-modified="'+r[i].modified+'" '
      +'data-name="'+r[i].name+'">'
      +'<span class="file-title">'+title+'</span>'
      +'<div class="icon" data="'+itype+'"><i class="fa fa-'+itype+'"></i></div>'
      +'<div class="name">'+pushFilename(r[i].name)+'</div>'
      +'<div class="size">'+filesize_format(r[i].size).toUpperCase()+'</div>'
      +'<div class="permission">'+r[i].permission+'</div>'
      +'<div class="modified">'+modifiedTime(r[i].modified)+'</div>'
      //+'<div class="ext">'+(r[i].extension&&r[i].type=='file'?r[i].extension:'')+'</div>'
      //+'<div class="mime">'+(r[i].type=='dir'?'directory':r[i].mime)+'</div>'
      +'</div>';
    if(r[i].type=='dir'){html+=htc;}
    else{htmlFile+=htc;}
  }cb.innerHTML=html+htmlFile+'<div class="row-padding"></div>';
  if(exgrid){
    cb.style.paddingLeft='4px';
    return gridImageThumb();
  }else{
    cb.style.paddingLeft='0px';
  }cb.scrollTop=0;
  rearrangeContentNames();
}
/* print drives content after prepared by desktop
   r = object of prepared drives content
 */
function driveContent(r){
  if(typeof r!=='object'||r===null){return splash('Error: Drive content is not valid.');}
  var cn=gebi('tnav');
  if(cn){cn.innerHTML='';}
  var con=gebi('explorer_content');
  if(!con){return splash('Failed to get content element.');}
  var html='<div class="row-padding"></div>';
  for(var i in r){
    html+='<div class="drive" onclick="dirListD(\''+r[i].name+'\')" data-file="'+r[i].name+'">'
      +'<div class="drive-name"><i class="fa fa-hdd-o"></i>'+i+'</div>'
      +'<div class="progress"><div class="progress-value" '
      +'style="width:'+((r[i].total-r[i].free)/r[i].total*100)+'%;" max="'+r[i].total+'"></div>'
      +'</div>'
      +'<div class="drive-detail">['
      +filesize_format(r[i].free).toUpperCase()
      +', '+filesize_format(r[i].total).toUpperCase()
      +', '+filesize_format(r[i].total-r[i].free).toUpperCase()
      +', '+((r[i].total-r[i].free)/r[i].total*100).toFixed(2)+'%'
      +']</div>'
      +'</div>';
  }con.innerHTML=html+'<div class="row-padding"></div>';
  con.style.paddingLeft='4px';
  con.scrollTop=0;
}
/* load desktop drives */
function desktop(){
  var nav=gebi('explorer_navigator');
  if(!nav){return splash('Error: Failed to get navigator element.');}
  nav.innerHTML='<div class="explore-ganjel-atas"></div>'
    +'<ul><li style="border:0px none;margin-left:-7px;">'
    +'<div class="explorer-desktop" style="margin-left:5px;" onclick="desktop()">'
    +'<i class="fa fa-laptop"></i>Desktop</div>'
    +'<ul id="desktop"></ul></li></ul><div class="explore-ganjel-bawah"></div>';
  var dt=gebi('desktop');
  if(!dt){return splash('Error: Failed to get desktop element.');}
  loader('Loading...');
  return loadDrives(function(r){
    loader(false);
    DRIVES={},EXPLORED={':root':[]},EXPLORED_FULL={':root':[]},CURRENT_DIR=':root';
    var html='';
    for(var i in r){
      EXPLORED[':root'].push(r[i].name);
      EXPLORED_FULL[':root'].push(r[i].name);
      DRIVES[r[i].name]=i;
      html+='<li data-file="'+r[i].name+'">'
        +'<span class="padding"></span><div onclick="dirList(\''+r[i].name+'\')">'
        +'<span class="dir-title">'+r[i].name+(r[i].name!=i?' ('+i+')':'')+'</span>'
        +'<i class="fa fa-folder" id="icon-'+r[i].name+'"></i>'+i+'</div>'
        +'<ul id="'+r[i].name+'"></ul></li>';
    }dt.innerHTML=html;
    nav.scrollTop=0;
    return driveContent(r);
  });
}
/* load drives information, then prepare the result for desktop
   c = function of callback
 */
function loadDrives(c){
  var r=INI;
  if(!r){r={windows:{root:'/'},linux:{root:'/'}};}
  var dr=window.navigator.platform.match(/^win/ig)?r.windows:r.linux;
  var fd=[];
  for(var i in dr){fd.push(dr[i]);}
  GL.drives(fd,function(rr){
    if(typeof rr!=='object'||rr===null){
      return call(c,[false,false]);
    }var out={};
    for(var i in rr){
      if(rr[i].status!='ready'&&rr[i].name!='/'){continue;}
      var key=i;
      if(fd.indexOf(i)>=0){for(var ii in dr){
        if(dr[ii]==i){key=ii;break;}
      }}out[key]=rr[i];
    }return call(c,[out]);
  },function(e){
    loader(false);
    return splash(e);
  });
}
/* print list of directory
   d  = string of directory path (fullpath)
   ld = bool of load recursively path by path, used by dirListRebuild
 */
function dirList(d,ld){
  navUListClean();
  if(typeof d!=='string'){return false;}
  var el=gebi(d);
  if(!el){return splash('Error: Failed to get element "'+d+'"');}
  var idn=gebi('icon-'+d);
  if(idn){
    if(idn.classList.contains('fa-folder-open')&&!ld){
      idn.classList.remove('fa-folder-open');
      idn.classList.add('fa-folder');
      el.innerHTML='';
      return;
    }
    idn.classList.remove('fa-folder');
    idn.classList.add('fa-spinner');
    idn.classList.add('fa-pulse');
    var ec=gebi('explorer_content');
    if(ec){ec.innerHTML='<div class="content-loader"><img src="'+smallGreyLoader()+'" /></div>';}
  }SCANNING=true;
  return GL.scan(d,false,function(r){
    if(idn){
      idn.classList.remove('fa-spinner');
      idn.classList.remove('fa-pulse');
      idn.classList.add('fa-folder');
    }if(!SCANNING){return;}
    SCANNING=false;
    var html='',dn=d.substr(-1)=='/'?d.substr(0,(d.length-1)):d;
    var dne=dn==''?'/':dn;EXPLORED[dne]=[];
    EXPLORED_FULL[dne]=[],CURRENT_DIR=d,CURRENT_LIST=r;
    for(var i in r){
      if(!DOTTED&&r[i].name.match(/^\./ig)){continue;}
      EXPLORED_FULL[dne].push(r[i].name);
      if(r[i].type!='dir'){continue;}
      EXPLORED[dne].push(r[i].name);
      html+='<li data-file="'+dn+'/'+r[i].name+'" '
        +'data-name="'+r[i].name+'" '
        +'data-type="'+r[i].type+'" '
        +'data-size="'+r[i].size+'" '
        +'data-modified="'+r[i].modified+'" '
        +'data-index="'+i+'">'
        +'<span class="padding"></span>'
        +'<div onclick="dirList(\''+dn+'/'+r[i].name+'\')" title="'+r[i].name+'">'
        +'<span class="dir-title">'+r[i].name+'</span>'
        +'<i class="fa fa-folder" id="icon-'+dn+'/'+r[i].name+'"></i>'+r[i].name+'</div>'
        +'<ul id="'+dn+'/'+r[i].name+'"></ul></li>';
    }el.innerHTML=html;
    dirListClearSelected();
    if(idn){
      idn.classList.remove('fa-folder');
      idn.classList.add('fa-folder-open');
      idn.parentElement.classList.add('navigator-selected');
    }
    if(window.EXPLORER_LIST_REBUILD){
      return dirListRebuild(window.EXPLORER_LIST_REBUILD);
    }return dirContent(r,d);
  },function(e){
    if(idn){
      idn.classList.remove('fa-spinner');
      idn.classList.remove('fa-pulse');
      idn.classList.add('fa-folder');
    }return splash(e);
  });
}
/* clear indicators of selected directory */
function dirListClearSelected(){
  var dns=gebcn('navigator-selected');
  if(dns){var i=dns.length;while(i--){
    dns[i].classList.remove('navigator-selected');
  }}
  var ffo=gebcn('fa-folder-open');
  if(ffo){var i=ffo.length;while(i--){
    var pd=ffo[i].parentElement.parentElement;
    if(!pd||!pd.children[2]){continue;}
    var pp=pd.children[2];
    if(!pp||!pp.id||!EXPLORED[pp.id]||EXPLORED[pp.id].length>0){continue;}
    ffo[i].classList.add('fa-folder');
    ffo[i].classList.remove('fa-folder-open');
  }}
}
/* print list of directory at double click
   d = string of directory path (fullpath)
 */
function dirListD(d){
  if(DIRLIST_DBL==d){
    DIRLIST_DBL=false;
    return dirListRebuild(d);
  }DIRLIST_DBL=d;
  setTimeout(function(){
    DIRLIST_DBL=false;
  },500);
}
/* open file after double click
   f = string of file path (fullpath)
   x = string of file extension, without leading dot
   z = int of file size
 */
function openFile(f,x,z){
  if(!DOTTED&&basename(f).match(/^\./ig)){return splash('Error: Forbidden to open.');}
  var lp=GLOAD_URL.match(/\?/)?'&':'?',
     url=GLOAD_URL+lp+'l='+GL.downloadQuery(f,8);
  if(INI.default.hasOwnProperty(x)&&W.hasOwnProperty(INI.default[x])){
    var data=getDataFileFromContent(f);
    W[INI.default[x]].apply(INI.default[x],[f,x,url,data]);
    return;
  }else if(INI.default[x]=='explorer'){
    return explorerFileOpener(f,x,url);
  }return explorerFileOpener(f,x,url);
}
/* open file double click indicator
   f = string of file path (fullpath)
   x = string of file extension, without leading dot
   z = int of file size
 */
function openFileD(f,x,z){
  if(DIRLIST_DBL==f){
    DIRLIST_DBL=false;
    return openFile(f,x,z);
  }DIRLIST_DBL=f;
  setTimeout(function(){
    DIRLIST_DBL=false;
  },500);
}
/* re-build directory path and prepare it to be loaded as dirList
   d = string of directory path (fullpath)
 */
function dirListRebuild(d){
  if(typeof d!=='string'){return false;}
  var n=window.EXPLORER_LIST_REBUILD_COUNT
    ?parseInt(window.EXPLORER_LIST_REBUILD_COUNT):1;
  var ex=d.split('/');
  if(n>ex.length){
    window.EXPLORER_LIST_REBUILD=null;
    window.EXPLORER_LIST_REBUILD_COUNT=null;
    return false;
  }var i=ex.length+1;
  while(i--){
    var em=ex.slice(0,i);
    if(gebi(em.join('/'))){n=i;break;}
  }
  var en=ex.slice(0,n);
  var dn=en.join('/');
  dn=dn==''?'/':dn;
  n++;
  window.EXPLORER_LIST_REBUILD=n>ex.length?null:d;
  window.EXPLORER_LIST_REBUILD_COUNT=n>ex.length?null:n;
  return dirList(dn,true);
}
/* get data from right-click chain */
function getDataFromChain(){
  if(!RIGHT_CLICK_CM||!RIGHT_CLICK_MP||!RIGHT_CLICK_MP.chain){
    return false;
  }var r={},chain=RIGHT_CLICK_MP.chain;
  for(var i=0;i<chain.length;i++){
    if(!chain[i].dataset.file){continue;}
    r={
      file:chain[i].dataset.file,
      name:chain[i].dataset.name,
      size:chain[i].dataset.size,
      type:chain[i].dataset.type,
      modified:chain[i].dataset.modified,
      index:chain[i].dataset.index,
      title:chain[i].title?chain[i].title:false,
    };break;
  }return r;
}
/* get element from right-click chain */
function getElementFromChain(){
  var tf=['navigator','content'];
  if(!RIGHT_CLICK_CM||!RIGHT_CLICK_MP||!RIGHT_CLICK_MP.chain){
    return false;
  }var r=false;
  if(tf.indexOf(RIGHT_CLICK_CM)>=0){
    var chain=RIGHT_CLICK_MP.chain;
    for(var i=0;i<chain.length;i++){
      if(!chain[i].dataset.file){continue;}
      var ii=RIGHT_CLICK_CM=='navigator'?i-1:i;
      r=chain[ii];break;
    }
  }return r;
}
/* remove right-click selection indicator */
function removeSelectedRC(){
  var rss=gebcn('right-click-selected');
  if(!rss||rss.length==0){return false;}
  var i=rss.length;
  while(i--){
    rss[i].classList.remove('right-click-selected');
  }return true;
}
/* add selected indicator element on right-click */
function addSelectedRC(){
  removeSelectedRC();
  var src=getElementFromChain();
  if(src){src.classList.add('right-click-selected');}
  if(src&&!src.classList.contains('click-content-selected')){
    return contentSelectorRemove();
  }return true;
}
/* remove selected contents */
function contentSelectorRemove(){
  SELECTED=null;
  var ccs=gebcn('click-content-selected');
  if(!ccs||ccs.length==0){return false;}
  var i=ccs.length;
  while(i--){
    ccs[i].classList.remove('click-content-selected');
  }return true;
}
/* select content element as clicked
   e = object event of window click event
 */
function contentSelector(e){
  if(!e.target){return contentSelectorRemove();}
  var el=false;
  if(e.target.dataset.file){
    el=e.target;
  }else if(e.target.parentNode
    &&e.target.parentNode.dataset.file){
    el=e.target.parentNode;
  }else if(e.target.parentNode
    &&e.target.parentNode.parentNode
    &&e.target.parentNode.parentNode.dataset.file){
    el=e.target.parentNode.parentNode;
  }
  if(!el||DRIVES.hasOwnProperty(el.dataset.file)){
    return contentSelectorRemove();
  }
  var data={
    file:el.dataset.file,
    name:el.dataset.name,
    type:el.dataset.type,
    size:el.dataset.size,
    modified:el.dataset.modified,
    index:el.dataset.index,
    row:el.classList.contains('row'),
    grid:el.classList.contains('grid'),
  };
  if(!data.row&&!data.grid){
    return contentSelectorRemove();
  }
  if(!e.ctrlKey){
    contentSelectorRemove();
    el.classList.add('click-content-selected');
    SELECTED=[data];
    return true;
  }
  el.classList.add('click-content-selected');
  SELECTED=Array.isArray(SELECTED)?SELECTED:[];
  SELECTED.push(data);
  console.log(data);
  
}
/* check function script is ready
   fn = string of function name
   cb = function of callback
   p  = int of ready position, 0 to 99 times
 */
function isReady(fn,cb,p){
  p=p?parseInt(p):0;
  if(p>=99||W[fn]){
    return callback(cb)(W[fn]&&typeof W[fn]==='function'?true:false);
  }return setTimeout(function(e){
    p++;return isReady(fn,cb,p);
  },100);
}
/* add apps to open with right-click
   dt = array of apps data, each contain object: {ns:<app_ns>,name:<app_name>}
   i  = int of index of apps data, generated automatically
 */
function addAppToOpenWith(dt,i){
  i=i?parseInt(i):0;
  if(!Array.isArray(dt)||!dt[i]){return false;}
  isReady(dt[i].ns,function(y){
    if(!y){return false;}
    RIGHT_CLICK_MENU.content.openWith.child[dt[i].ns]={
      name:dt[i].name,
      title:dt[i].name,
      icon:'external-link-square',
      href:RCHref('openWith',[dt[i].ns])
    };
    i++;
    return addAppToOpenWith(dt,i);
  });
}
/* re-arrange content names */
function rearrangeContentNames(){
  var dn=qsa('div.name');
  var i=dn.length,max=0;
  if(i==0){return false;}
  if(!dn[0].parentElement.classList.contains('row')){
    if(!dn[0].parentElement.classList.contains('grid')){return false;}
    while(i--){
      dn[i].style.removeProperty('width');
    }return true;
  }
  while(i--){
    dn[i].style.width='auto';
    var w=dn[i].offsetWidth;
    max=w>max?w:max;
  }i=dn.length;
  max=max<250?max:250;
  while(i--){
    dn[i].style.width=max+'px';
  }return true;
}
/* get data file from content
   - return object of data or false on failed
   f = string of file path (fullpath)
 */
function getDataFileFromContent(f){
  if(!f||typeof f!=='string'){return false;}
  var el=qs('div[data-file="'+f+'"]');
  if(!el){return false;}
  return {
    file:el.dataset.file,
    name:el.dataset.name,
    type:el.dataset.type,
    size:el.dataset.size,
    modified:el.dataset.modified,
    index:el.dataset.index,
  };
}


/* ----- right click functions ---- */
/* select all */
function selectAll(){
  var grid=gebcn('grid');
  var row=gebcn('row');
  if(!grid.length&&!row.length){return false;}
  var el=grid.length?grid:row;
  SELECTED=[];
  for(var i=0;i<el.length;i++){
    var data={
      file:el[i].dataset.file,
      name:el[i].dataset.name,
      type:el[i].dataset.type,
      size:el[i].dataset.size,
      modified:el[i].dataset.modified,
      index:el[i].dataset.index,
    };
    SELECTED.push(data);
    el[i].classList.add('click-content-selected');
  }return true;
}
/* open with
   fn = string function name W.function_name
 */
function openWith(fn){
  if(!W[fn]||typeof W[fn]!=='function'){
    return splash('Error: Application is not available.');
  }
  var data=getDataFromChain();
  if(!data||!data.file){
    return splash('Error: Failed to get data chain.');
  }
  if(DRIVES.hasOwnProperty(data.file)){
    return splash('Error: Cannot open drive.');
  }
  if(data.type!=='file'){
    var def=['explorerText','explorerImage','explorerAudio','explorerVideo','exploreriFrame'];
    if(def.indexOf(fn)>=0){
      return splash('Error: Require a valid file.');
    }
  }
  var ext=data.file.match(/\.[a-z0-9]+$/ig);
  ext=ext?ext[0].substr(1):'';
  var lp=GLOAD_URL.match(/\?/)?'&':'?',
     url=GLOAD_URL+lp+'l='+GL.downloadQuery(data.file,8);
  return W[fn].apply(fn,[data.file,ext,url,data]);
}
/* download a file */
function fileDownload(){
  var data=getDataFromChain();
  if(!data||!data.file){
    return splash('Error: Failed to get data chain.');
  }
  if(DRIVES.hasOwnProperty(data.file)){
    return splash('Error: Cannot download drive.');
  }
  if(data.type!=='file'){
    return splash('Error: Require a valid file.');
  }
  var lp=GLOAD_URL.match(/\?/)?'&':'?',
     url=GLOAD_URL+lp+'l='+GL.downloadQuery(data.file,8,false,true);
  return confirmX('Download the file?\r\n'+data.name,function(y){
    if(!y){return false;}
    W.open(url,'_blank');
  });
}
/* save edited file */
function editFileSave(){
  var el=gebi('explorer-text-editor');
  if(!el||!el.dataset.file){return false;}
  var file=el.dataset.file;
  var name=el.dataset.name;
  var path=file.replace(/\/[^\/]+$/ig,'');
  loader('Saving...<br />'+name);
  return GL.write(name,el.value,0,path,function(r){
    loader(false);
    refresh();
    return confirmX('File has been saved.\r\nClose the file?',function(y){
      if(!y){return false;}
      RIGHT_CLICK_MENU.dialog['save']=null;
      return closeDialog();
    });
  },function(e){
    loader(false);
    return splash(e);
  });
}
/* edit a file
   size = int data size after confirmed
 */
function editFile(size){
  var data=getDataFromChain();
  if(!data||!data.file){
    return splash('Error: Failed to get data chain.');
  }
  if(DRIVES.hasOwnProperty(data.file)){
    return splash('Error: Cannot edit drive.');
  }
  if(data.type!=='file'){
    return splash('Error: Require a valid file.');
  }
  if(!data.name.match(/\.(txt|ini|log|php|css|js|html|htm|xhtml|shtml|xml|json)$/ig)&&!size){
    if(data.size){
      return confirmX('File is not text content.'
        +'\r\nSize: '+filesize_format(data.size).toUpperCase()
        +'\r\nEdit however?',function(y){
        return y?editFile(data.size):false;
      });
    }return splash('Error: File is not text content.');
  }
  var td=ce('textarea');
  td.id='explorer-text-editor';
  td.dataset.file=data.file;
  td.dataset.name=data.name;
  td.spellcheck=false;
  td.classList.add('explorer-text');
  td.style.maxHeight=(W.innerHeight-88)+'px';
  td.style.height=(W.innerHeight-88)+'px';
  loader('Loading...<br />'+(data.name?data.name:basename(data.file)));
  if(data.name.match(/\.json$/ig)){
      return GL.read(data.file,0,parseInt(data.size),function(r){
      loader(false);
      td.value=r;
      var dial=explorerDialog(td,data.name,'pencil');
      RIGHT_CLICK_MENU.dialog['edit']=null;
      RIGHT_CLICK_MENU.dialog['save']=RCM.editFileSave;
    },function(e){
      loader(false);
      return splash(e);
    });
  }
  return GL.load(data.file,function(r){
    loader(false);
    td.value=r;
    var dial=explorerDialog(td,data.name,'pencil');
    RIGHT_CLICK_MENU.dialog['edit']=null;
    RIGHT_CLICK_MENU.dialog['save']=RCM.editFileSave;
  },function(e){
    loader(false);
    return splash(e);
  });
}
/* new upload submit
   files = array of object data files
   s     = int of starting index element 
   i     = int of index of data files, generated automatically
 */
function newUploadSubmit(files,s,i){
  i=i?parseInt(i):0;
  if(!s){return splash('Error: Invalid starting index.');}
  s=parseInt(s);
  if(!files||!files[i]){return refresh();}
  var file=files[i];
  var nf=CURRENT_DIR+'/'+file.name;
  var dt=qs('div[data-upload-index="'+s+'"]');
  var pr=qs('progress[data-upload-index="'+s+'"]');
  if(!dt||!pr){
    splash('Error: Failed to detect elements.');
    i++;s++;
    return newUploadSubmit(files,s,i);
  }
  if(qs('div[data-file="'+nf+'"]')){
    dt.innerText='Error: File does exist. - '
      +filesize_format_kb(file.size).toUpperCase()
      +' - '+pushFilename(file.name);
    pr.parentElement.removeChild(pr);
    i++;s++;
    return newUploadSubmit(files,s,i);
  }
  return GL.upload(file,CURRENT_DIR,function(r){
    refresh();i++;s++;
    return newUploadSubmit(files,s,i);
  },function(e){
    dt.innerText=e+' - '
      +filesize_format_kb(file.size).toUpperCase()
      +' - '+pushFilename(file.name);
    i++;s++;
    return newUploadSubmit(files,s,i);
  },function(e){
    var pc=e.gload.loaded/e.gload.total*100;
    dt.innerText=Math.floor(pc)+'% - '
      +filesize_format_kb(file.size).toUpperCase()
      +' - '+pushFilename(file.name);
    pr.value=e.gload.loaded;
    pr.max=e.gload.total;
  });
}
/* new upload */
function newUpload(){
  var el=ce('div');
  el.style.height=(W.innerHeight-103)+'px';
  el.style.maxHeight=(W.innerHeight-103)+'px';
  el.classList.add('explorer-upload');
  el.innerHTML='';
  var it=ce('input');
  it.type='file';
  it.multiple=true;
  it.classList.add('explorer-upload-input');
  var ot=ce('div');
  ot.classList.add('explorer-upload-output');
  el.appendChild(it);
  el.appendChild(ot);
  var dial=explorerDialog(el,'Upload','upload');
  var index=1;
  it.addEventListener('change',function(e){
    if(!this.files||!this.files[0]){return false;}
    var files=this.files;
    var start=index;
    for(var i=0;i<files.length;i++){
      var df=qs('progress[data-name="'+files[i].name+'"]');
      if(df){continue;}
      var pr=ce('progress');
      pr.max=100;
      pr.value=0;
      pr.classList.add('explorer-upload-progress');
      pr.dataset.uploadIndex=index;
      var dt=ce('div');
      dt.classList.add('explorer-upload-detail');
      dt.dataset.uploadIndex=index;
      dt.innerText=filesize_format_kb(files[i].size).toUpperCase()
        +' - '+pushFilename(files[i].name);
      el.appendChild(dt);
      el.appendChild(pr);
      index++;
    }return newUploadSubmit(files,start);
  },false);
}
/* new file */
function newFile(){
  return promptX('Insert file name:','New File',function(y){
    if(!y){return false;}
    var nf=CURRENT_DIR+'/'+y;
    var el=qs('div[data-file="'+nf+'"]');
    if(el){return splash('Error: File does exist.');}
    loader('Creating...<br />'+y);
    GL.newFile(nf,function(r){
      loader(false);
      return refresh();
    },function(e){
      loader(false);
      return splash(e);
    });
  });
}
/* new directory */
function newDirectory(){
  return promptX('Insert directory name:','New Directory',function(y){
    if(!y){return false;}
    var nf=CURRENT_DIR+'/'+y;
    var el=qs('div[data-file="'+nf+'"]');
    if(el){return splash('Error: Directory does exist.');}
    loader('Creating...<br />'+y);
    GL.newDir(nf,function(r){
      loader(false);
      return refresh();
    },function(e){
      loader(false);
      return splash(e);
    });
  });
}
/* rename files and directories - helper for renameFile
   - do bulk renaming files and directories
   d = array of data files, each contains object of data file
   n = string of new file name
   s = string of starting number of file name
   i = int index of data, generate automatically
 */
function renameFiles(d,n,s,i){
  i=i?parseInt(i):0;
  if(!d||!d[i]){return refresh();}
  if(!s.toString().match(/^\d+$/ig)){
    return splash('Error: Invalid starting number.');
  }
  var sl=s.toString().length;
  var sm=s.toString().match(/^0+/);
  var sn=parseInt(s);
  s=sm?fillZeroFirst(sn,sl):sn;
  var ext=d[i].name.match(/\.[a-z0-9]+$/ig);
  ext=ext?ext[0].toLowerCase():'';
  var nn=dirname(d[i].file)+'/'+n+s+ext;
  sn++;
  var ns=sm?fillZeroFirst(sn,sl):parseInt(sn);
  loader('Renaming...<br />'+d[i].name+'<br />to<br />'+basename(nn));
  GL.rename(d[i].file,nn,function(r){
    loader(false);
    if(d[i].type&&d[i].type=='dir'){
      var li=qs('li[data-file="'+d[i].file+'"]');
      if(li){li.parentElement.removeChild(li);}
      refresh();
    }i++;
    return renameFiles(d,n,ns,i);
  },function(e){
    loader(false);
    splash(e);i++;
    return renameFiles(d,n,ns,i);
  });
}
/* rename file or directory */
function renameFile(){
  var data=getDataFromChain();
  if(!data||!data.file){
    if(!Array.isArray(SELECTED)){
      return splash('Error: Failed to get data chain.');
    }data=SELECTED[0];
  }
  if(DRIVES.hasOwnProperty(data.file)){
    return splash('Error: Cannot rename drive.');
  }
  if(Array.isArray(SELECTED)&&SELECTED.length>1){
    data=SELECTED;
    return promptX('Insert new '+data.length+' files name:','',function(fn){
      if(!fn){return false;}
      return promptX('Starting number:','01',function(sn){
        if(!sn){return false;}
        SELECTED=null;
        return renameFiles(data,fn,sn);
      });
    });
  }
  var type=data.type=='dir'?'directory':'file';
  var path=data.file.replace(/\/[^\/]+$/ig,'');
  return promptX('Insert new '+type+' name:',data.name,function(y){
    if(!y){return false;}
    if(y.toString().match(/\//ig)){return splash('Error: Invalid character.');}
    var nf=path+'/'+y;
    var el=qs('div[data-file="'+nf+'"]');
    if(el){return splash('Error: New '+type+' does exist.');}
    loader('Renaming...<br />'+data.name+'<br />to<br />'+y);
    GL.rename(data.file,nf,function(r){
      loader(false);
      if(data.type=='dir'){
        if(CURRENT_DIR==data.file){CURRENT_DIR=path;}
        var li=qs('li[data-file="'+data.file+'"]');
        if(li){li.parentElement.removeChild(li);}
      }return refresh();
    },function(e){
      loader(false);
      return splash(e);
    });
  });
}
/* delete files or directories */
function deleteTrash(){
  var data=getDataFromChain();
  var select=false;
  if(!data||!data.file){
    if(!Array.isArray(SELECTED)){
      return splash('Error: Failed to get data chain.');
    }data=SELECTED[0];
    select=true;
  }
  if(DRIVES.hasOwnProperty(data.file)){
    return splash('Error: Cannot delete drive.');
  }
  var type=data.type=='dir'?'directory':'file';
  var name=data.name;
  var here='this';
  if(Array.isArray(SELECTED)&&(RIGHT_CLICK_CM=='content'||select)){
    if(SELECTED.length>1){
      data=SELECTED;
      type='files';
      here='these';
      name=data.length+' files';
    }else{
      data=SELECTED[0];
    }
  }
  data=Array.isArray(data)?data:[data];
  return confirmX('Delete '+here+' '+type+'?\r\n'+name,function(y){
    if(!y){return false;}
    SELECTED=null;
    return deleteTrashSubmit(data);
  });
}
/* delete submit files or directory
   d = array of data - data.file, data.name, data.type
   i = int index of data array
 */
function deleteTrashSubmit(d,i){
  i=i?i:0;
  if(!d||!d[i]){return refresh();}
  loader('Deleting...<br />'+d[i].name);
  GL.delete(d[i].file,function(r){
    loader(false);
    if(d[i].type&&d[i].type=='dir'){
      if(CURRENT_DIR==d[i].file){
        CURRENT_DIR=CURRENT_DIR.replace(/\/[^\/]+$/ig,'');
      }
      var li=qs('li[data-file="'+d[i].file+'"]');
      if(li){li.parentElement.removeChild(li);}
    }
    if(d[i].type&&d[i].type=='dir'){
      refresh();
    }i++;
    return deleteTrashSubmit(d,i);
  },function(e){
    loader(false);
    splash(e);i++;
    return deleteTrashSubmit(d,i);
  });
}
/* paste clipboard */
function pasteCB(){
  if(!CLIPBOARD){return false;}
  var dir=CURRENT_DIR;
  if(RIGHT_CLICK_CM=='navigator'){
    dir=RIGHT_CLICK_MP.data;
  }
  var type=false,data=null;
  if(CLIPBOARD.copy){
    var data=CLIPBOARD.copy;
    var type='copy';
    data=Array.isArray(data)?data:[data];
    pasteCBCopy(data,dir);
    SELECTED=null;
  }else if(CLIPBOARD.cut){
    var data=CLIPBOARD.cut;
    var type='cut';
    data=Array.isArray(data)?data:[data];
    pasteCBCut(data,dir);
    CLIPBOARD=null;
    SELECTED=null;
  }
  if(type=='cut'||type===false||data===null){
    RIGHT_CLICK_MENU.content['paste']=null;
    RIGHT_CLICK_MENU.content_blank['separator2']=null;
    RIGHT_CLICK_MENU.content_blank['paste']=null;
    RIGHT_CLICK_MENU.navigator['paste']=null;
  }
}
/* paste clipboard as cut
   data = array of data - data.file, data.type, ...
   d    = string of target paste directory
   i    = int index of data array
 */
function pasteCBCut(data,d,i){
  i=i?i:0;
  if(!data||!d||!data[i]){return refresh();}
  loader('Moving...<br />'+data[i].name);
  GL.rename(data[i].file,d+'/'+data[i].name,function(r){
    loader(false);
    if(data[i].type&&data[i].type=='dir'){
      var li=qs('li[data-file="'+data[i].file+'"]');
      if(li){li.parentElement.removeChild(li);}
      refresh();
    }i++;
    return pasteCBCut(data,d,i);
  },function(e){
    loader(false);
    splash(e);i++;
    return pasteCBCut(data,d,i);
  });
}
/* paste clipboard as copy
   data = array of data - data.file, data.type, ...
   d    = string of target paste directory
   i    = int index of data array
 */
function pasteCBCopy(data,d,i){
  i=i?i:0;
  if(!data||!d||!data[i]){return refresh();}
  loader('Copying...<br />'+data[i].name);
  var tg=data[i].type=='dir'?d:d+'/'+data[i].name;
  GL.copy(data[i].file,tg,function(r){
    loader(false);
    if(data[i].type&&data[i].type=='dir'){
      refresh();
    }i++;
    return pasteCBCopy(data,d,i);
  },function(e){
    loader(false);
    splash(e);i++;
    return pasteCBCopy(data,d,i);
  });
}
/* copy files to clipboard */
function copyToCB(){
  var data=getDataFromChain();
  var select=false;
  if(!data||!data.file){
    if(!Array.isArray(SELECTED)){
      return splash('Error: Failed to get data chain.');
    }data=SELECTED[0];
    select=true;
  }
  if(DRIVES.hasOwnProperty(data.file)){
    return splash('Error: Cannot copy drive.');
  }
  if(Array.isArray(SELECTED)&&(RIGHT_CLICK_CM=='content'||select)){
    data=SELECTED;
  }
  CLIPBOARD={copy:data};
  RIGHT_CLICK_MENU.content['paste']=RCM.paste;
  RIGHT_CLICK_MENU.content_blank['separator2']=RCM.separator;
  RIGHT_CLICK_MENU.content_blank['paste']=RCM.paste;
  RIGHT_CLICK_MENU.navigator['paste']=RCM.paste;
  return splash('Copied to clipboard.');
}
/* cut files to clipboard */
function cutToCB(){
  var data=getDataFromChain();
  var select=false;
  if(!data||!data.file){
    if(!Array.isArray(SELECTED)){
      return splash('Error: Failed to get data chain.');
    }data=SELECTED[0];
    select=true;
  }
  if(DRIVES.hasOwnProperty(data.file)){
    return splash('Error: Cannot move drive.');
  }
  if(Array.isArray(SELECTED)&&(RIGHT_CLICK_CM=='content'||select)){
    data=SELECTED;
  }
  CLIPBOARD={cut:data};
  RIGHT_CLICK_MENU.content['paste']=RCM.paste;
  RIGHT_CLICK_MENU.content_blank['separator2']=RCM.separator;
  RIGHT_CLICK_MENU.content_blank['paste']=RCM.paste;
  RIGHT_CLICK_MENU.navigator['paste']=RCM.paste;
  return splash('Cutted to clipboard.');
}
/* set grid or list */
function setGrid(){
  var g=parseInt(getCookie('explorer-grid'))?true:false;
  setCookie('explorer-grid',(g?0:1));
  var dr=gebcn(g?'grid':'row');
  if(!dr||dr.length==0){return false;}
  var i=dr.length;
  while(i--){
    dr[i].classList.add(g?'row':'grid');
    dr[i].classList.remove(g?'grid':'row');
  }
  var cb=gebi('explorer_content');
  if(cb){cb.style.paddingLeft=(g?0:4)+'px';}
  var list={name:'List View',title:'List View',icon:'list',href:btoa(JSON.stringify({fn:'setGrid',args:[]}))};
  var grid={name:'Grid View',title:'Grid View',icon:'th',href:btoa(JSON.stringify({fn:'setGrid',args:[]}))};
  rearrangeContentNames();
  RIGHT_CLICK_MENU.content.grid=(parseInt(getCookie('explorer-grid'))?list:grid);
  RIGHT_CLICK_MENU.content_blank.grid=(parseInt(getCookie('explorer-grid'))?list:grid);
  return g?gridImageThumbClear():gridImageThumb();
}
/* grid image thumb - helper for setGrid */
function gridImageThumb(i){
  i=i?i:0;
  var dic=qs('div.grid[data-index="'+i+'"]');
  if(!dic||!parseInt(getCookie('explorer-grid'))||!dic.children[1]){return false;}
  var data=dic.children[1].getAttribute('data');
  if(data!='image'){
    i++;
    return gridImageThumb(i);
  }
  var fn=dic.getAttribute('data-file');
  var lp=GLOAD_URL.match(/\?/)?'&':'?',
     url=GLOAD_URL+lp+'l='+GL.downloadQuery(fn,8,true);
  dic.children[1].firstChild.classList.remove('fa-image');
  dic.children[1].firstChild.classList.add('fa-spinner');
  dic.children[1].firstChild.classList.add('fa-pulse');
  var el=new Image();
  el.onload=function(e){
    if(!parseInt(getCookie('explorer-grid'))){return false;}
    dic.children[2].classList.add('name-hide');
    dic.children[1].removeChild(dic.children[1].firstChild);
    dic.children[1].appendChild(el);
    dic.children[1].style.height='100px';
    i++;
    return gridImageThumb(i);
  };
  el.onerror=function(e){
    if(!parseInt(getCookie('explorer-grid'))){return false;}
    dic.children[1].firstChild.classList.add('fa-image');
    dic.children[1].firstChild.classList.remove('fa-spinner');
    dic.children[1].firstChild.classList.remove('fa-pulse');
    i++;
    return gridImageThumb(i);
  };
  el.src=url;
  return true;
}
/* grid clear image thumb - helper for setGrid */
function gridImageThumbClear(){
  var dic=qsa('div.icon[data="image"]');
  if(!dic){return false;}
  var i=dic.length;
  while(i--){
    if(!dic[i]||!dic[i].parentElement){continue;}
    var el=ce('i');
    el.classList.add('fa');
    el.classList.add('fa-image');
    dic[i].parentElement.children[2].classList.remove('name-hide');
    dic[i].removeChild(dic[i].firstChild);
    dic[i].appendChild(el);
    dic[i].style.height='auto';
  }return true;
}
/* sort files by
   n = string of dataset key, example: [data-file] means, n=file
   d = bool of reverse
 */
function sortBy(n,d){
  var cb=gebi('explorer_content');
  if(!cb){return splash('Failed to get content body element.');}
  var g=parseInt(getCookie('explorer-grid'))?true:false;
  var dr=qsa('.'+(g?'grid':'row')+'[data-'+n+']');
  if(!dr){return splash('Failed to get data '+n+'.');}
  var sz=[],sd=[],si={},i=dr.length;
  while(i--){
    var ind=fillZeroFirst(dr[i].getAttribute('data-'+n))+dr[i].getAttribute('data-file');
    var type=dr[i].getAttribute('data-type');
    if(type=='dir'){sd.push(ind);}
    else{sz.push(ind);}
    si[ind]=dr[i];
    dr[i].parentElement.removeChild(dr[i]);
  }sz.sort();sd.sort();
  if(d){sz.reverse();sd.reverse();}
  EXPLORED_FULL[CURRENT_DIR]=[];
  cb.innerHTML='<div class="row-padding"></div>';
  for(var i in sd){
    if(!si[sd[i]]){console.log(sd[i]);continue;}
    cb.appendChild(si[sd[i]]);
    EXPLORED_FULL[CURRENT_DIR].push(si[sd[i]].getAttribute('data-name'));
  }
  for(var i in sz){
    if(!si[sz[i]]){console.log(sz[i]);continue;}
    cb.appendChild(si[sz[i]]);
    EXPLORED_FULL[CURRENT_DIR].push(si[sz[i]].getAttribute('data-name'));
  }
  cb.innerHTML+='<div class="row-padding"></div>';
  return true;
}
/* refresh current opened directory */
function refresh(){
  if(CURRENT_DIR!=':root'){
    return dirListRebuild(CURRENT_DIR);
  }window.location.reload();
}


/* ----- internal application ----- */
/* explorer file opener
   f   = string of file path (fullpath)
   x   = string of file extension (without leading dot)
   url = string of generated GLoad URL
 */
function explorerFileOpener(f,x,url){
  if(x.match(/^jpg|jpeg|png|gif|ico|webp|svg|bmp$/ig)){
    return explorerImage(f,x,url);
  }else if(x.match(/^txt|ini|log|php|css|js|json$/ig)){
    return explorerText(f,x,url);
  }else if(x.match(/^mp3|wav|ogg$/ig)){
    return explorerAudio(f,x,url);
  }else if(x.match(/^html|htm|xhtml|shtml|xml$/ig)){
    return exploreriFrame(f,x,url);
  }else if(x.match(/^mp4$/ig)){
    return explorerVideo(f,x,url);
  }else if(INI.core.default_text){
    return explorerText(f,x,url);
  }else if(OPEN_IN_SYSTEM){
    if(window.navigator.platform.match(/^win/ig)){
      return confirmX(basename(f)+'\r\nOpen file in System?',function(yes){
        return yes?explorerFileOpenBySystemWin(f,x,url):false;
      },'Open in System');
    }
  }return splash('Error: Has no properly app to open the file.');
}
/* explorer video */
function explorerVideo(f,x,url){
  var glv=new gload(GLOAD_URL,(3600*4));
  var lp=GLOAD_URL.match(/\?/)?'&':'?',
    nurl=GLOAD_URL+lp+'l='+glv.downloadQuery(f,16);
  var au=ce('video');
  au.src=nurl;
  au.classList.add('explorer-video');
  au.id='explorer-video';
  au.oncontextmenu=absorbEvent;
  var el=ce('div');
  el.classList.add('audio-player');
  el.innerHTML='<div class="audio-logo-video" id="audio-logo"></div>'
    +'<div class="audio-indicator" id="audio-indicator">'
    +'<div id="audio-progress" class="audio-progress"></div>'
    +'</div>'
    +'<div id="audio-vocal" class="audio-vocal">'
    +'<span id="audio-timer"></span><br />'+basename(f)
    +'</div>'
    +'<div class="audio-control" id="audio-control">'
    +'<button class="audio-button" id="audio-prev"><i class="fa fa-step-backward"></i></button>'
    +'<button class="audio-button" id="audio-play"><i class="fa fa-play"></i></button>'
    +'<button class="audio-button" id="audio-next"><i class="fa fa-step-forward"></i></button>'
    +'<button class="audio-button" id="audio-repeat"><i class="fa fa-repeat"></i></button>'
    +'<button class="audio-button" id="audio-expand"><i class="fa fa-expand"></i></button>'
    +'</div>';
  var di=explorerDialog(el,f,x);
  var logo=gebi('audio-logo');
  logo.appendChild(au);
  logo.style.padding='0px';
  logo.style.maxHeight=(W.innerHeight-SHARED_HEIGHT-155)+'px';
  au.style.maxHeight=(W.innerHeight-SHARED_HEIGHT-155)+'px';
  logo.parentElement.style.paddingTop='0px';
  var progress=gebi('audio-progress');
  var indicator=gebi('audio-indicator');
  var prev=gebi('audio-prev');
  var next=gebi('audio-next');
  var play=gebi('audio-play');
  var repeat=gebi('audio-repeat');
  var timer=gebi('audio-timer');
  var expand=gebi('audio-expand');
  play.disabled=true;
  timer.innerText='Loading...';
  var ac=gebi('audio-control');
  var spinner=ce('div');
  spinner.innerHTML='<i class="fa fa-spinner fa-pulse"></i>';
  spinner.classList.add('audio-loader');
  ac.insertBefore(spinner,ac.firstChild);
  if(expand){expand.onclick=function(){
    this.blur();
    return requestFullscreen(au);
  };}
  if(repeat){
    if(window.AUDIO_REPEAT==1){
      repeat.firstChild.style.color='#591';
    }else if(window.AUDIO_REPEAT==2){
      repeat.firstChild.style.color='#37b';
    }
    repeat.onclick=function(e){
      this.blur();
      if(window.AUDIO_REPEAT==1){
        window.AUDIO_REPEAT=2;
        repeat.firstChild.style.color='#37b';
      }else if(window.AUDIO_REPEAT==2){
        window.AUDIO_REPEAT=0;
        repeat.firstChild.style.color='#333';
      }else{
        window.AUDIO_REPEAT=1;
        repeat.firstChild.style.color='#591';
      }
    };
  }
  var dn=dirname(f);
  var fn=basename(f);
  if(EXPLORED_FULL[dn]){
    var efs=EXPLORED_FULL[dn],ef=[];
    for(var i in efs){
      if(efs[i].match(/\.(mp4)$/ig)){
        ef.push(efs[i]);
      }
    }
    var cur=ef.indexOf(fn);
    if(cur>=0){
      var nf=ef[cur+1]?ef[cur+1]:ef[0];
      var pf=ef[cur-1]?ef[cur-1]:ef[ef.length-1];
    }
  }
  if(next&&nf){next.onclick=function(e){
    this.blur();
    var lp=GLOAD_URL.match(/\?/)?'&':'?',
    next_url=GLOAD_URL+lp+'l='+GL.downloadQuery(dn+'/'+nf,8);
    return explorerVideo(dn+'/'+nf,x,next_url);
  };}
  if(prev&&pf){prev.onclick=function(e){
    this.blur();
    var lp=GLOAD_URL.match(/\?/)?'&':'?',
    prev_url=GLOAD_URL+lp+'l='+GL.downloadQuery(dn+'/'+pf,8);
    return explorerVideo(dn+'/'+pf,x,prev_url);
  };}
  au.onerror=function(e){
    if(ac){ac.removeChild(spinner);}
    timer.innerText='Error: Failed to open video.';
    timer.style.color='red';
    return splash('Error: Failed to open video.');
  };
  au.onloadeddata=function(e){
    if(ac){ac.removeChild(spinner);}
    timer.innerText='';
    play.disabled=false;
    var idtime=3600*7*1000;
    indicator.onclick=function(e){
      var status=play.getAttribute('status');
      if(status=='pause'){
        var pos=(e.clientX-20)/indicator.offsetWidth*100;
        var ct=pos/100*au.duration;
        au.currentTime=ct;
        progress.style.width=(au.currentTime/au.duration*100)+'%';
        timer.innerText=(new Date((au.currentTime*1000)-idtime).toTimeString().substr(0,8))+' - '
          +(new Date((au.duration*1000)-idtime).toTimeString().substr(0,8))+' ('
          +(new Date((au.duration*1000)-(au.currentTime*1000)-idtime).toTimeString().substr(0,8))+')';
      }else{
        var pos=(e.clientX-20)/indicator.offsetWidth*100;
        var ct=pos/100*au.duration;
        au.currentTime=ct;
      }
    };
    au.ontimeupdate=function(ep){
      if(!au){return;}
      progress.style.width=(au.currentTime/au.duration*100)+'%';
      timer.innerText=(new Date((au.currentTime*1000)-idtime).toTimeString().substr(0,8))+' - '
        +(new Date((au.duration*1000)-idtime).toTimeString().substr(0,8))+' ('
        +(new Date((au.duration*1000)-(au.currentTime*1000)-idtime).toTimeString().substr(0,8))+')';
    };
    if(window.AUDIO_AUTOPLAY){
      au.play();
      play.innerHTML='<i class="fa fa-pause"></i>';
      play.setAttribute('status','play');
    }
    au.onended=function(){
      if(window.AUDIO_REPEAT==1){
        play.setAttribute('status','play');
        play.innerHTML='<i class="fa fa-pause"></i>';
        return au.play();
      }
      play.setAttribute('status','pause');
      play.innerHTML='<i class="fa fa-play"></i>';
      if(typeof nf==='string'&&ef&&(cur<(ef.length-1)||window.AUDIO_REPEAT==2)){
        var lp=GLOAD_URL.match(/\?/)?'&':'?',
        next_url=GLOAD_URL+lp+'l='+GL.downloadQuery(dn+'/'+nf,8);
        return explorerVideo(dn+'/'+nf,x,next_url);
      }
    };
    play.onclick=function(e){
      var status=play.getAttribute('status');
      this.blur();
      if(status=='play'){
        au.pause();
        play.setAttribute('status','pause');
        play.innerHTML='<i class="fa fa-play"></i>';
        window.AUDIO_AUTOPLAY=false;
      }else{
        au.play();
        play.setAttribute('status','play');
        play.innerHTML='<i class="fa fa-pause"></i>';
        window.AUDIO_AUTOPLAY=true;
      }
    };
  };
}
/* explorer audio */
function explorerAudio(f,x,url){
  var gla=new gload(GLOAD_URL,(3600*4));
  var lp=GLOAD_URL.match(/\?/)?'&':'?',
    nurl=GLOAD_URL+lp+'l='+gla.downloadQuery(f,16);
  var au=new Audio(nurl);
  au.classList.add('explorer-audio');
  var el=ce('div');
  el.classList.add('audio-player');
  el.innerHTML='<div class="audio-logo"><i class="fa fa-music"></i></div>'
    +'<div class="audio-indicator" id="audio-indicator">'
    +'<div id="audio-progress" class="audio-progress"></div>'
    +'</div>'
    +'<div id="audio-vocal" class="audio-vocal">'
    +'<span id="audio-timer"></span><br />'+basename(f)
    +'</div>'
    +'<div class="audio-control" id="audio-control">'
    +'<button class="audio-button" id="audio-prev"><i class="fa fa-step-backward"></i></button>'
    +'<button class="audio-button" id="audio-play"><i class="fa fa-play"></i></button>'
    +'<button class="audio-button" id="audio-next"><i class="fa fa-step-forward"></i></button>'
    +'<button class="audio-button" id="audio-repeat"><i class="fa fa-repeat"></i></button>'
    +'</div>';
  el.appendChild(au);
  var di=explorerDialog(el,f,x);
  var progress=gebi('audio-progress');
  var indicator=gebi('audio-indicator');
  var prev=gebi('audio-prev');
  var next=gebi('audio-next');
  var play=gebi('audio-play');
  var repeat=gebi('audio-repeat');
  var timer=gebi('audio-timer');
  play.disabled=true;
  timer.innerText='Loading...';
  var ac=gebi('audio-control');
  var spinner=ce('div');
  spinner.innerHTML='<i class="fa fa-spinner fa-pulse"></i>';
  spinner.classList.add('audio-loader');
  ac.insertBefore(spinner,ac.firstChild);
  if(repeat){
    if(window.AUDIO_REPEAT==1){
      repeat.firstChild.style.color='#591';
    }else if(window.AUDIO_REPEAT==2){
      repeat.firstChild.style.color='#37b';
    }
    repeat.onclick=function(e){
      this.blur();
      if(window.AUDIO_REPEAT==1){
        window.AUDIO_REPEAT=2;
        repeat.firstChild.style.color='#37b';
      }else if(window.AUDIO_REPEAT==2){
        window.AUDIO_REPEAT=0;
        repeat.firstChild.style.color='#333';
      }else{
        window.AUDIO_REPEAT=1;
        repeat.firstChild.style.color='#591';
      }
    };
  }
  var dn=dirname(f);
  var fn=basename(f);
  if(EXPLORED_FULL[dn]){
    var efs=EXPLORED_FULL[dn],ef=[];
    for(var i in efs){
      if(efs[i].match(/\.(mp3|wav|ogg)$/ig)){
        ef.push(efs[i]);
      }
    }
    var cur=ef.indexOf(fn);
    if(cur>=0){
      var nf=ef[cur+1]?ef[cur+1]:ef[0];
      var pf=ef[cur-1]?ef[cur-1]:ef[ef.length-1];
    }
  }
  if(next&&nf){next.onclick=function(e){
    this.blur();
    var lp=GLOAD_URL.match(/\?/)?'&':'?',
    next_url=GLOAD_URL+lp+'l='+GL.downloadQuery(dn+'/'+nf,8);
    return explorerAudio(dn+'/'+nf,x,next_url);
  };}
  if(prev&&pf){prev.onclick=function(e){
    this.blur();
    var lp=GLOAD_URL.match(/\?/)?'&':'?',
    prev_url=GLOAD_URL+lp+'l='+GL.downloadQuery(dn+'/'+pf,8);
    return explorerAudio(dn+'/'+pf,x,prev_url);
  };}
  au.onerror=function(e){
    ac.removeChild(spinner);
    timer.innerText='Error: Failed to open audio.';
    timer.style.color='red';
    return splash('Error: Failed to open audio.');
  };
  au.onloadeddata=function(e){
    ac.removeChild(spinner);
    timer.innerText='';
    play.disabled=false;
    var idtime=3600*7*1000;
    indicator.onclick=function(e){
      var status=play.getAttribute('status');
      if(status=='pause'){
        var pos=(e.clientX-20)/indicator.offsetWidth*100;
        var ct=pos/100*au.duration;
        au.currentTime=ct;
        progress.style.width=(au.currentTime/au.duration*100)+'%';
        timer.innerText=(new Date((au.currentTime*1000)-idtime).toTimeString().substr(0,8))+' - '
          +(new Date((au.duration*1000)-idtime).toTimeString().substr(0,8))+' ('
          +(new Date((au.duration*1000)-(au.currentTime*1000)-idtime).toTimeString().substr(0,8))+')';
      }else{
        var pos=(e.clientX-20)/indicator.offsetWidth*100;
        var ct=pos/100*au.duration;
        au.currentTime=ct;
      }
    };
    au.ontimeupdate=function(ep){
      if(!au){return;}
      progress.style.width=(au.currentTime/au.duration*100)+'%';
      timer.innerText=(new Date((au.currentTime*1000)-idtime).toTimeString().substr(0,8))+' - '
        +(new Date((au.duration*1000)-idtime).toTimeString().substr(0,8))+' ('
        +(new Date((au.duration*1000)-(au.currentTime*1000)-idtime).toTimeString().substr(0,8))+')';
    };
    if(window.AUDIO_AUTOPLAY){
      au.play();
      play.innerHTML='<i class="fa fa-pause"></i>';
      play.setAttribute('status','play');
    }
    au.onended=function(){
      if(window.AUDIO_REPEAT==1){
        play.setAttribute('status','play');
        play.innerHTML='<i class="fa fa-pause"></i>';
        return au.play();
      }
      play.setAttribute('status','pause');
      play.innerHTML='<i class="fa fa-play"></i>';
      if(typeof nf==='string'&&ef&&(cur<(ef.length-1)||window.AUDIO_REPEAT==2)){
        var lp=GLOAD_URL.match(/\?/)?'&':'?',
        next_url=GLOAD_URL+lp+'l='+GL.downloadQuery(dn+'/'+nf,8);
        return explorerAudio(dn+'/'+nf,x,next_url);
      }
    };
    play.onclick=function(e){
      var status=play.getAttribute('status');
      this.blur();
      if(status=='play'){
        au.pause();
        play.setAttribute('status','pause');
        play.innerHTML='<i class="fa fa-play"></i>';
        window.AUDIO_AUTOPLAY=false;
      }else{
        au.play();
        play.setAttribute('status','play');
        play.innerHTML='<i class="fa fa-pause"></i>';
        window.AUDIO_AUTOPLAY=true;
      }
    };
  };
}
/* explorer windows explorer */
function explorerFileOpenBySystemWin(f,x,url){
  var td=ce('div');
  td.classList.add('explorer-text');
  td.style.maxHeight=(W.innerHeight-88)+'px';
  td.innerText='Loading...';
  var di=explorerDialog(td,f,x);
  var fn=f.replace(/\//ig,'\\');
  fn=fn.match(/\s/ig)?'"'+fn+'"':fn;
  GL.shellExec('explorer '+fn,CURRENT_DIR,function(r){
    td.innerText=r.toString();
  },function(e){
    td.innerText=e;
  });
}
/* explorer iframe */
function exploreriFrame(f,x,url){
  var fr=ce('iframe');
  fr.classList.add('explorer-iframe');
  fr.src=url;
  var di=explorerDialog(fr,f,x);
  di.children[1].style.height=(W.innerHeight-68)+'px';
}
/* explorer text */
function explorerText(f,x,url,d){
  var td=ce('textarea');
  td.dataset.file=f;
  td.dataset.name=basename(f);
  td.dataset.type='file';
  td.classList.add('explorer-text');
  td.setAttribute('readonly','readonly');
  td.style.maxHeight=(W.innerHeight-88)+'px';
  td.style.height=(W.innerHeight-88)+'px';
  var df=qs('div[data-file="'+f+'"]');
  if(!df||!df.dataset.name||!df.dataset.type||!df.dataset.size){
    return GL.load(f,function(r){
      td.value=r;
      var di=explorerDialog(td,f,x);
      RIGHT_CLICK_MENU.dialog['save']=null;
      RIGHT_CLICK_MENU.dialog['edit']=RCM.edit;
    },function(e){
      return splash(e);
    });
  }
  var data={
    file:df.dataset.file,
    name:df.dataset.name,
    type:df.dataset.type,
    size:parseInt(df.dataset.size),
  };
  if(!data.name.match(/\.(txt|ini|log|php|css|js|html|htm|xhtml|shtml|xml|json)$/ig)&&!d){
    if(data.size){
      return confirmX('File is not text content.'
        +'\r\nSize: '+filesize_format(data.size).toUpperCase()
        +'\r\nOpen as text however?',function(y){
        if(!y&&OPEN_IN_SYSTEM){
          if(window.navigator.platform.match(/^win/ig)){
            return confirmX(basename(f)+'\r\nOpen file in System?',function(yes){
              return yes?explorerFileOpenBySystemWin(f,x,url):false;
            },'Open in System');
          }
        }return y?explorerText(f,x,url,true):false;
      });
    }return splash('Error: File is not text content.');
  }
  var limit=16*1024;pos=0;
  var maxi=Math.pow(8,7); /* 2 mb */
  if(data.size<maxi&&!data.name.match(/\.json$/ig)){
    return GL.load(f,function(r){
      td.value=r;
      var di=explorerDialog(td,f,x);
      RIGHT_CLICK_MENU.dialog['save']=null;
      RIGHT_CLICK_MENU.dialog['edit']=RCM.edit;
    },function(e){
      return splash(e);
    });
  }
  limit=data.size<limit?data.size:limit;
  td.value='';
  var di=explorerDialog(td,f,x);
  RIGHT_CLICK_MENU.dialog['save']=null;
  RIGHT_CLICK_MENU.dialog['edit']=RCM.edit;
  W.isReading=true;
  return GL.read(f,pos,limit,function(r){
    td.value+=r;pos+=limit;
    W.isReading=false;
    td.onscroll=function(e){
      if(pos>=data.size||W.isReading){return false;}
      console.log(pos,limit+pos,data.size);
      W.isReading=true;
      return GL.read(f,pos,limit,function(rr){
        td.value+=rr;pos+=limit;
        W.isReading=false;
      },function(e){
        return splash(e);
      });
    };
  },function(e){
    return splash(e);
  });
}
/* explorer image */
function explorerImage(f,x,url){
  var el=new Image();
  el.alt='Loading...';
  el.classList.add('explorer-image');
  el.style.maxHeight=(W.innerHeight-108)+'px';
  el.onload=function(e){
    el.alt='';
    return explorerImageNav(f,el,x);
  };
  el.onerror=function(e){
    el.alt='Error: Failed to load image.';
  };
  el.src=url;
  var di=explorerDialog(el,f,x);
}
/* explorer image navigation - helper for explorerImage
   f  = string of file path (fullpath)
   el = object node of element of current image loaded
   x  = string of file extension, basically for dialog icon
 */
function explorerImageNav(f,el,x){
  var dn=dirname(f);
  var fn=basename(f);
  if(!EXPLORED_FULL[dn]){return;}
  var efs=EXPLORED_FULL[dn],ef=[];
  for(var i in efs){
    if(efs[i].match(/\.(jpg|jpeg|png|gif|ico|webp|svg|bmp)$/ig)){
      ef.push(efs[i]);
    }
  }
  var cur=ef.indexOf(fn);
  if(cur<0){return;}
  var next=ef[cur+1]?ef[cur+1]:ef[0];
  var prev=ef[cur-1]?ef[cur-1]:ef[ef.length-1];
  var nav=ce('div');
  nav.classList.add('explorer-image-navigation');
  nav.innerHTML='<table cellpadding="0" cellspacing="0" border="0"><tbody><tr>'
    +'<td id="explorer-image-prev"><i class="fa fa-arrow-left"></i></td>'
    +'<td id="explorer-image-next"><i class="fa fa-arrow-right"></i></td>'
    +'</tr></tbody></table>';
  el.parentElement.appendChild(nav);
  var ein=gebi('explorer-image-next');
  var eip=gebi('explorer-image-prev');
  if(ein){
    ein.title=next;
    ein.onclick=function(e){
      var lp=GLOAD_URL.match(/\?/)?'&':'?',
      next_url=GLOAD_URL+lp+'l='+GL.downloadQuery(dn+'/'+next,8);
      return explorerImage(dn+'/'+next,x,next_url);
    };
  }
  if(eip){
    eip.title=prev;
    eip.onclick=function(e){
      var lp=GLOAD_URL.match(/\?/)?'&':'?',
      prev_url=GLOAD_URL+lp+'l='+GL.downloadQuery(dn+'/'+prev,8);
      return explorerImage(dn+'/'+prev,x,prev_url);
    };
  }
}
/* explorer dialog
   el = object node of element that would be appended to dialog
   s  = string of dialog title name
   x  = string of icon key, taken from INI.icons converted to W.ICONS
 */
function explorerDialog(el,s,x){
  id='explorer-dialog';
  var old=gebi(id);
  if(old){old.parentElement.removeChild(old);}
  var da=ce('div');
  da.id=id;
  da.classList.add(id);
  var db=ce('div');
  db.classList.add(id+'-background');
  var di=ce('div');
  di.classList.add(id+'-body');
  var dc=ce('div');
  dc.classList.add(id+'-close');
  var dsa=ce('div');
  dsa.classList.add(id+'-strip');
  var dsb=ce('div');
  dsb.classList.add(id+'-strip');
  var dh=ce('div');
  dh.classList.add(id+'-head');
  dh.innerHTML='<i class="fa fa-'+(ICONS[x]?ICONS[x]:'file')+'"></i>';
  dh.innerHTML+=typeof s==='string'?htmlspecialchars(basename(s)):'Explorer';
  dc.appendChild(dsa);
  dc.appendChild(dsb);
  di.appendChild(el);
  da.appendChild(db);
  da.appendChild(di);
  da.appendChild(dh);
  da.appendChild(dc);
  if(XPL){XPL.appendChild(da);}
  else{D.body.appendChild(da);}
  dc.onclick=function(e){
    da.parentElement.removeChild(da);
  };return da;
}
/* close dialog */
function closeDialog(){
  id='explorer-dialog';
  var old=gebi(id);
  if(old){old.parentElement.removeChild(old);}
  return true;
}
/* terminal */
function terminal(f,x,url){
  var td=ce('textarea');
  td.classList.add('explorer-text');
  td.style.maxHeight=(W.innerHeight-88)+'px';
  td.style.height=(W.innerHeight-88)+'px';
  td.setAttribute('readonly','readonly');
  td.value='$ ';
  var di=explorerDialog(td,'terminal','terminal');
  td.focus();
  window.TERMINAL_LOADING=false;
  window.TERMINAL_HISTORY=[];
  window.TERMINAL_CURRENT=-1;
  td.onkeyup=function(e){
    if(window.TERMINAL_LOADING){return;}
    if(e.keyCode==8){
      if(td.value.substr(-2)=='$ '){return;}
      td.value=td.value.substr(0,td.value.length-1);
      return;
    }
    if(e.keyCode==40){
      var sp=td.value.split(/\r\n|\r|\n/ig);
      var cmd=sp[sp.length-1].substr(2);
      var ncmd='';
      if(window.TERMINAL_HISTORY.length>0&&window.TERMINAL_HISTORY[window.TERMINAL_CURRENT+1]){
        ncmd=window.TERMINAL_HISTORY[window.TERMINAL_CURRENT+1];
        window.TERMINAL_CURRENT=window.TERMINAL_HISTORY.indexOf(ncmd);
      }else{
        window.TERMINAL_CURRENT=window.TERMINAL_HISTORY.length;
      }
      sp[sp.length-1]='$ '+ncmd;
      td.value=sp.join('\r\n');
      return;
    }
    if(e.keyCode==38){
      var sp=td.value.split(/\r\n|\r|\n/ig);
      var cmd=sp[sp.length-1].substr(2);
      var ncmd='';
      if(window.TERMINAL_HISTORY.length>0&&window.TERMINAL_HISTORY[window.TERMINAL_CURRENT-1]){
        ncmd=window.TERMINAL_HISTORY[window.TERMINAL_CURRENT-1];
        window.TERMINAL_CURRENT=window.TERMINAL_HISTORY.indexOf(ncmd);
      }else{
        window.TERMINAL_CURRENT=-1;
      }
      sp[sp.length-1]='$ '+ncmd;
      td.value=sp.join('\r\n');
      return;
    }
    if(e.keyCode==39){
      if(window.TERMINAL_HISTORY.length==0){return;}
      var sp=td.value.split(/\r\n|\r|\n/ig);
      var cmd=sp[sp.length-1].substr(2);
      var ncmd=cmd,index=cmd==''?window.TERMINAL_CURRENT-1:window.TERMINAL_CURRENT;
      if(window.TERMINAL_HISTORY[index]
        &&window.TERMINAL_HISTORY[index].substr(0,cmd.length)==cmd){
        ncmd=window.TERMINAL_HISTORY[index].substr(0,cmd.length+1);
        window.TERMINAL_CURRENT=index;
      }
      sp[sp.length-1]='$ '+ncmd;
      td.value=sp.join('\r\n');
      return;
    }
    if(e.keyCode==13){
      var sp=td.value.split(/\r\n|\r|\n/ig);
      td.value+='\r\n';
      var cmd=sp[sp.length-1].substr(2);
      if(cmd=='cls'){td.value='$ ';return;}
      window.TERMINAL_LOADING=true;
      if(window.TERMINAL_HISTORY.indexOf(cmd)>=0){
        window.TERMINAL_CURRENT=window.TERMINAL_HISTORY.indexOf(cmd)+1;
      }else{
        window.TERMINAL_HISTORY.push(cmd);
        window.TERMINAL_CURRENT=window.TERMINAL_HISTORY.length;
      }
      return GL.shellExec(cmd,CURRENT_DIR,function(r){
        window.TERMINAL_LOADING=false;
        td.value+=(r=='OK'?'':r+'\r\n')+'$ ';
        td.scrollTop=td.offsetHeight*sp.length;
      },function(e){
        window.TERMINAL_LOADING=false;
        td.value+=e.toString()+'\r\n$ ';
      });
    }
    if(e.key.length==1){td.value+=e.key;}
  };
}


/* ----- center tab ----- */
/* make movable up */
function centerTabUp(e){
  if(!W.MOB){return false;}
  W.MOB=false;
  var tl=gebi('tleft'),tr=gebi('tright');
  var wl=parseInt(tl.style.width);
  var wr=parseInt(tr.style.width);
  SHARED_WINDOW=wl>wr?wr:wl;
  setCookie('explorer-column',wl>wr?'false':'true');
}
/* make movable move */
function centerTabMove(e){
  if(!W.MOB){return false;}
  var el=W.MOB.el;
  var isParent=W.MOB.isParent;
  var x=e.changedTouches?e.changedTouches[0].pageX:e.screenX;
  var w=x-W.MOB.x;
  var tts={
    wl:gebi('tleft'),
    wr:gebi('tright'),
    wn:gebi('tnav')
  };
  for(var i in tts){
    var nw=i=='wl'?W.MOB[i]+w:W.MOB[i]-w;
    tts[i].style.width=nw+'px';
    tts[i].style.minWidth=nw+'px';
    tts[i].style.maxWidth=nw+'px';
  }
}
/* make movable down */
function centerTabDown(e){
  var el=null,isParent=false;
  if(!e.target.id||!e.target.id.match(/^tcenter$/ig)){
    isParent=true;
    if(!e.target.parentNode.id||!e.target.parentNode.id.match(/^tcenter$/ig)){
      return false;
    }el=e.target.parentNode;
  }el=el?el:e.target;
  var tl=gebi('tleft'),tr=gebi('tright'),tc=gebi('tcenter'),tn=gebi('tnav');
  W.MOB={
    x:e.changedTouches?e.changedTouches[0].pageX:e.screenX,
    y:e.changedTouches?e.changedTouches[0].pageY:e.screenY,
    wc:el.offsetWidth,
    wr:tr.offsetWidth,
    wn:tn.offsetWidth,
    wl:tl.offsetWidth,
    el:el,
    isParent:isParent,
  };
}


/* ----- external functions ----- */
/* push filename to specipic length
   n = string of filename
   l = int of length; default: 32
 */
function pushFilename(n,l){
  if(typeof n!=='string'){return false;}
  l=l?parseInt(l):0x20;
  if(n.length<=l){return n;}
  var fn=n.replace(/\.[a-z0-9]+$/ig,'');
  var ext=n.match(/\.[a-z0-9]+$/ig);
  ext=ext?ext[0]:'.';
  var p=l-(ext.length+2);
  return fn.substr(0,p)+'..'+ext;
}
/* fill zero fisrt
   s = string of numbers
   f = int of zero leading length; default: 16
 */
function fillZeroFirst(s,f){
  s=s.toString().match(/^\d+$/g)?s.toString():'0';
  f=f?parseInt(f):0x10;
  var t=f-s.length,t=t>0?t:0;
  return '0'.repeat(t)+''+s;
}
/* prevent long press menu */
function absorbEvent(event){
  var e=event||window.event;
  e.preventDefault&&e.preventDefault();
  e.stopPropagation&&e.stopPropagation();
  e.cancelBubble=true;
  e.returnValue=false;
  return false;
}
/* default fullscreen
   el = object node of element
 */
function requestFullscreen(el){
  el=el?el:document.body;
  if(el.requestFullscreen){
    el.requestFullscreen();
  }else if(el.msRequestFullscreen){
    el.msRequestFullscreen();
  }else if(el.mozRequestFullScreen){
    el.mozRequestFullScreen();
  }else if(el.webkitRequestFullscreen){
    el.webkitRequestFullscreen();
  }
}
function exitFullscreen(){
  if(document.exitFullscreen){
    document.exitFullscreen();
  }else if(document.msExitFullscreen){
    document.msExitFullscreen();
  }else if(document.mozCancelFullScreen){
    document.mozCancelFullScreen();
  }else if(document.webkitExitFullscreen){
    document.webkitExitFullscreen();
  }
}
/* add single quotes slashes
   s = string to be added
 */
function addslashes(s){
  return s.toString().replace(/(')/,'\\$1');
}
/* file base name
   f = string of file path (fullpath)
 */
function basename(f){
  var m=f.toString().replace(/\\/g,'/').replace(/\/$/g,'').match(/[^\/]+$/ig);
  return m?m[0]:f;
}
/* file directory name
   f = string of file path (fullpath)
 */
function dirname(f){
  return f.toString().replace(/\\/g,'/').replace(/\/[^\/]+(\/)?$/ig,'');
}
/* call function from string
   fn   = string of function name
   args = array of arguments
 */
function call(fn,args){
  args=Array.isArray(args)?args:[args];
  return typeof fn==='function'?fn.apply(fn,args):false;
}
/* get callback function
   fn = string of function name
 */
function callback(fn){
  return typeof fn==='function'?fn:function(){};
}
/* modified date from time
   t = int of time second (usually generated by php time function)
 */
function modifiedTime(t){
  var d=new Date(parseInt(t)*1000);
  var n=new Date(),r=[];
  if(d.getFullYear()==n.getFullYear()&&d.getMonth()==n.getMonth()){
    if(d.getDate()==n.getDate()){
      return 'Today '+d.toTimeString().substr(0,5);
    }else if((n.getDate()-d.getDate())==1){
      return 'Yesterday '+d.toTimeString().substr(0,5);
    }
  }var t=d.getDate(),b=d.getMonth()+1;
  r.push(d.getFullYear().toString().substr(0));
  r.push(b<10?'0'+b:b),r.push(t<10?'0'+t:t);
  return r.join('-');
}
/* file size format as kilo byte
   b = int of byte
 */
function filesize_format_kb(b){
  b=b%1===0?b:0;
  var r=Math.ceil(b/1024).toString().split('');
  var i=r.length,t='',c=0;
  while(i--){
    if(c<3){t=r[i]+t;c++;}
    else{t=r[i]+','+t;c=1;}
  }return t+' kb';
}
/* file size format from byte to yotta byte
   b = int of byte
 */
function filesize_format(b){
  b=b%1===0?b:0;
  var x=['','k','m','g','t','p','e','z','y'];
  var r=1024,i=x.length;
  while(i--){
    var p=Math.pow(r,i);
    if(b>=p){
      var l=b/p,f=l<10?3:l<100?2:i>0?1:0;
      return l.toFixed(1).toString().replace(/\.?[0]+$/g,'')+' '+x[i]+'b';
    }
  }return b+' b';
}
/* sort an array - insensitive-case
   a = array to be sorted
 */
function sort(a){
  if(!Array.isArray(a)){return false;}
  var b=JSON.parse(JSON.stringify(a).toLowerCase()).sort();
  var c={},r=[];
  for(var i in a){c[a[i].toLowerCase()]=a[i];}
  for(var i in b){r.push(c[b[i]]);}return r;
}
/* parse ini from file - [require: header.js and function parse_ini_string]
   f = string of file path (fullpath)
   c = function of callback
   
 */
function parse_ini_file(f,c){
  W.post(f,function(r){
    var p=false;
    if(typeof r!=='string'||r.match(/^error/ig)){p=false;}
    p=parse_ini_string(r);
    call(c,[p]);
  });
}
/* parse ini from string
   data = string of ini data string
 */
function parse_ini_string(data){
  if(typeof data!=="string"){return;}
  var ex=data.split(/\r\n|\r|\n/g);
  var res={},store='',index='',pin='';
  for(var i in ex){
    if(ex[i]==''&&index==''){continue;}
    else if(ex[i].match(/^;/g)){continue;}
    else if(ex[i].match(/^\[(.*)\]/ig)){
      pin=ex[i].replace(/^\[/ig,'').replace(/\]\s*$/ig,'');
      res[pin]={};
    }else if(ex[i].match(/^.+=\s*/ig)&&index==''){
      var mt=ex[i].match(/^(.+)=\s*"(.*)"\s*$/ig);
      var mi=ex[i].match(/^[^=]+/ig);
      if(mt&&mi){
        index=mi[0].replace(/^\s+|\s+$/ig,'');
        res[pin][index]=mt[0].substr(mi[0].length).replace(/^\s*=\s*"|\s*"\s*$/ig,'');
        index='';
        continue;
      }
      var exi=ex[i].match(/^.+=\s*/ig);
      if(mi){
        index=mi[0].replace(/^\s+|\s+$/ig,'');
      }else{
        index=exi[0].replace(/=\s*$/ig,'').replace(/^\s+|\s+$/ig,'');
      }
      exi=ex[i].replace(/^.+=\s*/ig,'');
      if(exi.match(/^".*"\s*$/ig)){
        res[pin][index]=exi.substr(1).replace(/"\s*$/ig,'');
        index='';
      }else if(exi.match(/^"/ig)){
        store=exi.substr(1)+'\r\n';
      }else{
        if(typeof res[pin]==='undefined'){continue;}
        res[pin][index]=exi.replace(/^\s+|\s+$/ig,'');
        index='';
      }exi=null;
    }else if(ex[i].match(/"\s*$/ig)&&index!==''){
      if(typeof res[pin]==='undefined'){continue;}
      store+=ex[i].replace(/"\s*$/ig,'')+'\r\n';
      res[pin][index]=store;
      store='',index='';
    }else if(index!==''){
      store+=ex[i]+'\r\n';
    }
  }return res;
}
/* splash message
   str = string of message
   t   = int of timeout in second; default: 3
 */
function splash(str,t){
  if(typeof str!=='string'){return;}
  var id='splash';
  var div=gebi(id);
  if(div){div.parentElement.removeChild(div);}
  if(window.SPLASH_TIMEOUT){clearTimeout(window.SPLASH_TIMEOUT);}
  var div=ce('div');
  div.id=id;
  div.setAttribute('class','splash');
  if(str.match(/[\u0600-\u06ff]/ig)){
    div.style.fontFamily='Traditional Arabic';
    div.style.fontSize='200%';
  }else{
    div.style.width='auto';
  }
  div.innerText=str;
  div.style.left='-100%';
  D.body.appendChild(div);
  var dw=div.offsetWidth/2;
  div.style.left='calc(50% - '+dw+'px)';
  if(div){div.oncontextmenu=function(e){
    e.preventDefault();
    e.stopPropagation();
    e.cancelBubble=true;
    return false;
  };}
  var tt=t?(t*1000):3000;
  window.SPLASH_TIMEOUT=setTimeout(function(e){
    var div=gebi(id);
    div.style.top='-100%';
    setTimeout(function(e){
      if(div.parentElement){div.parentElement.removeChild(div);}
    },1500);
  },tt);
}
/* new loading view - loader-171229 - require nothing
   text = mixed, string of loading text
          and bool false or null to close loader
 */
function loader(text){
  var id='loader-171229';
  var lp=document.getElementById(id);
  if(lp){
    if(text&&lp.childNodes[2]){
      lp.childNodes[2].innerHTML=text;
      return;
    }else{lp.parentElement.removeChild(lp);}
  }if(!text){return;}
  var ld=document.createElement('div');
  ld.setAttribute('style','position:fixed;width:0px;height:0px;top:50%;left:50%;z-index:1000;');
  ld.id=id;
  var bg='<div style="background-color:#fff;opacity:0.8;position:fixed;width:100%;height:100%;'
    +'top:0px;left:0px;right:0px;bottom:0px;margin:0px;padding:0px;z-index:1001;"></div>';
  var image='data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzMiAzMiIgd2lkdGg9IjMyIiBoZWlnaHQ9IjMyIiBmaWxsPSIjY2NjIj4KICA8cGF0aCBvcGFjaXR5PSIuMjUiIGQ9Ik0xNiAwIEExNiAxNiAwIDAgMCAxNiAzMiBBMTYgMTYgMCAwIDAgMTYgMCBNMTYgNCBBMTIgMTIgMCAwIDEgMTYgMjggQTEyIDEyIDAgMCAxIDE2IDQiLz4KICA8cGF0aCBkPSJNMTYgMCBBMTYgMTYgMCAwIDEgMzIgMTYgTDI4IDE2IEExMiAxMiAwIDAgMCAxNiA0eiI+CiAgICA8YW5pbWF0ZVRyYW5zZm9ybSBhdHRyaWJ1dGVOYW1lPSJ0cmFuc2Zvcm0iIHR5cGU9InJvdGF0ZSIgZnJvbT0iMCAxNiAxNiIgdG89IjM2MCAxNiAxNiIgZHVyPSIwLjhzIiByZXBlYXRDb3VudD0iaW5kZWZpbml0ZSIgLz4KICA8L3BhdGg+Cjwvc3ZnPgoK';
  var img='<div style="margin:-70px 0px 0px 0px;padding:0px;left:0px;width:100%;height:32px;'
    +'line-height:32px;vertical-align:top;text-align:center;font-family:Tahoma,consolas,monospace;'
    +'color:#777;font-size:13px;z-index:1002;position:fixed;">'
    +'<img src="'+image+'" width="32px" height="32px" style="width:32px;height:32px;" /></div>';
  var ct='<div style="margin:-35px 0px 0px 0px;padding:0px;left:0px;width:100%;height:50px;cursor:default;'
    +'line-height:15px;vertical-align:top;text-align:center;font-family:inherit,Tahoma,consolas,monospace;'
    +'color:#777;font-size:13px;z-index:1002;position:fixed;">'+text+'</div>';
  ld.innerHTML=bg+img+ct;
  document.body.appendChild(ld);
  return ld.childNodes[2];
}
/* promptX [require: alertX function]
   s   = string of content alert
   def = string of default input
   cb  = function of callback
   h   = string of header title
   ok  = string of OK button
   no  = string of Cancel button
 */
function promptX(s,def,cb,h,ok,no){
  h=typeof h==='string'?h:'Prompt';
  no=typeof no==='string'?no:'Cancel';
  def=typeof def==='string'?def:'';
  return alertX(s,function(a,bg,head,body,foot,but){
    var bc=ce('button');
    bc.id='cancel-button';
    bc.innerText=no;
    bc.classList.add('alert-button');
    body.innerHTML='<div id="prompt-text"></div><div id="prompt-input"></div>';
    var pt=gebi('prompt-text');
    var pi=gebi('prompt-input');
    pt.innerText=s;
    pi.style.padding='10px 5px 5px';
    pi.innerHTML='<input id="input-prompt" type="text" />';
    var ip=gebi('input-prompt');
    ip.style.border='1px solid #bbb';
    ip.style.padding='5px 7px';
    ip.style.width='calc(100% - 26px)';
    ip.value=def;
    ip.select();
    ip.focus();
    foot.appendChild(bc);
    var cancel=gebi('cancel-button');
    if(cancel){cancel.onclick=function(e){
      var d=gebi('alert');
      var b=gebi('alert-bg');
      if(d){d.parentElement.removeChild(d);}
      if(b){b.parentElement.removeChild(b);}
      return typeof cb==='function'?cb(false):false;
    };}
    if(but){but.onclick=function(e){
      var d=gebi('alert');
      var b=gebi('alert-bg');
      if(d){d.parentElement.removeChild(d);}
      if(b){b.parentElement.removeChild(b);}
      return typeof cb==='function'?cb(ip.value):false;
    };}
    ip.onkeyup=function(e){
      if(e.keyCode!==13){return false;}
      var d=gebi('alert');
      var b=gebi('alert-bg');
      if(d){d.parentElement.removeChild(d);}
      if(b){b.parentElement.removeChild(b);}
      return typeof cb==='function'?cb(ip.value):false;
    };
  },h,ok);
}
/* confirmX [require: alertX function]
   s  = string of content alert
   cb = function of callback
   h  = string of header title
   ok = string of OK button
   no = string of Cancel button
 */
function confirmX(s,cb,h,ok,no){
  h=typeof h==='string'?h:'Confirm';
  no=typeof no==='string'?no:'Cancel';
  return alertX(s,function(a,bg,head,body,foot,but){
    var bc=ce('button');
    bc.id='cancel-button';
    bc.innerText=no;
    bc.classList.add('alert-button');
    foot.appendChild(bc);;
    var cancel=gebi('cancel-button');
    if(cancel){cancel.onclick=function(e){
      var d=gebi('alert');
      var b=gebi('alert-bg');
      if(d){d.parentElement.removeChild(d);}
      if(b){b.parentElement.removeChild(b);}
      return typeof cb==='function'?cb(false):false;
    };}
    if(but){but.onclick=function(e){
      var d=gebi('alert');
      var b=gebi('alert-bg');
      if(d){d.parentElement.removeChild(d);}
      if(b){b.parentElement.removeChild(b);}
      return typeof cb==='function'?cb(true):false;
    };}
  },h,ok);
}
/* ----- ALERT [require: header.js] -----
   s  = string of content alert
   cb = function of callback
   h  = string of header title
   ok = string of OK button
 */
function alertX(s,cb,h,ok){
  var d=gebi('alert');
  var b=gebi('alert-bg');
  if(d){d.parentElement.removeChild(d);}
  if(b){b.parentElement.removeChild(b);}
  var d=ce('div');
  var b=ce('div');
  d.id='alert';
  b.id='alert-bg';
  s=typeof s==='string'?s:'';
  h=typeof h==='string'?h:'Alert';
  ok=typeof ok==='string'?ok:'OK';
  d.innerHTML='<div id="alert-header"></div><div id="alert-body"></div>'
    +'<div id="alert-footer"><button class="alert-button" id="alert-button"></button></div>';
  D.body.appendChild(b);
  D.body.appendChild(d);
  var d=gebi('alert');
  var b=gebi('alert-bg');
  var dh=gebi('alert-header');
  var db=gebi('alert-body');
  var df=gebi('alert-footer');
  var but=gebi('alert-button');
  if(dh){dh.innerText=h;}
  if(db){db.innerText=s;}
  if(but){but.innerText=ok;}
  if(d){d.oncontextmenu=function(e){
    e.preventDefault();
    e.stopPropagation();
    e.cancelBubble=true;
    return false;
  };}
  if(b){b.oncontextmenu=function(e){
    e.preventDefault();
    e.stopPropagation();
    e.cancelBubble=true;
    return false;
  };}
  if(but){but.onclick=function(e){
    var d=gebi('alert');
    var b=gebi('alert-bg');
    if(d){d.parentElement.removeChild(d);}
    if(b){b.parentElement.removeChild(b);}
  };}
  if(typeof cb==='function'){
    var d=gebi('alert');
    var b=gebi('alert-bg');
    return cb(d,b,dh,db,df,but);
  }
}
/* small grey loader (16x11) - base64 encoded */
function smallGreyLoader(){
  return 'data:image/gif;base64,R0lGODlhEAALAPQAAP///wAAANra2tDQ0Orq6gYGBgAAAC4uLoKCgmBgYLq6uiIiIkpKSoqKimRkZL6+viYmJgQEBE5OTubm5tjY2PT09Dg4ONzc3PLy8ra2tqCgoMrKyu7u7gAAAAAAAAAAACH5BAkLAAAAIf4aQ3JlYXRlZCB3aXRoIGFqYXhsb2FkLmluZm8AIf8LTkVUU0NBUEUyLjADAQAAACwAAAAAEAALAAAFLSAgjmRpnqSgCuLKAq5AEIM4zDVw03ve27ifDgfkEYe04kDIDC5zrtYKRa2WQgAh+QQJCwAAACwAAAAAEAALAAAFJGBhGAVgnqhpHIeRvsDawqns0qeN5+y967tYLyicBYE7EYkYAgAh+QQJCwAAACwAAAAAEAALAAAFNiAgjothLOOIJAkiGgxjpGKiKMkbz7SN6zIawJcDwIK9W/HISxGBzdHTuBNOmcJVCyoUlk7CEAAh+QQJCwAAACwAAAAAEAALAAAFNSAgjqQIRRFUAo3jNGIkSdHqPI8Tz3V55zuaDacDyIQ+YrBH+hWPzJFzOQQaeavWi7oqnVIhACH5BAkLAAAALAAAAAAQAAsAAAUyICCOZGme1rJY5kRRk7hI0mJSVUXJtF3iOl7tltsBZsNfUegjAY3I5sgFY55KqdX1GgIAIfkECQsAAAAsAAAAABAACwAABTcgII5kaZ4kcV2EqLJipmnZhWGXaOOitm2aXQ4g7P2Ct2ER4AMul00kj5g0Al8tADY2y6C+4FIIACH5BAkLAAAALAAAAAAQAAsAAAUvICCOZGme5ERRk6iy7qpyHCVStA3gNa/7txxwlwv2isSacYUc+l4tADQGQ1mvpBAAIfkECQsAAAAsAAAAABAACwAABS8gII5kaZ7kRFGTqLLuqnIcJVK0DeA1r/u3HHCXC/aKxJpxhRz6Xi0ANAZDWa+kEAA7';
}




/* --- coding functions - [UNSTABLE] --- */
/* coding html */
function codingHTML(el){
  var html=el.innerHTML.split(/\n/).join('<br />'),
        pt=/(&lt;[a-z0-9]+.*&gt;|&lt;\/[a-z0-9]&gt;)/g,
        pc=/(&lt;\!\-\-.*\-\-&gt;)/ig,pa=/[a-z]+=/gi,pat=/[a-z]+=('[^']*'|"[^"]*")/ig,
        ptc=/((&lt;\!\-\-.*\-\-&gt;)|(&lt;[a-z0-9]+.*&gt;|&lt;\/[a-z0-9]&gt;))/ig;
  el.innerHTML=html.replace(ptc,function(m){
    /* comment */
    if(m.match(pc)){
      return m.replace(pc,function(m){
        return '<span class="comment">'+m+'</span>';
      });
    }
    m=m.replace(pat,function(m){
      m=m.replace(pa,function(m){
        return '<span class="const">'+m+'</span>';
      });
      return '<span class="string">'+m+'</span>';
    });
    return '<span class="htmltag">'+m+'</span>';
  });
}
/* coding javascript */
function codingJS(el){
  var html=el.innerHTML,
      ps='(\'[^\']*(\\\\\'[^\']*)+\'|\'[^\']*\'|"[^"]*(\\\\"[^"]*)+"|"[^"]*")',
      pf='([a-z_][a-z0-9_]+)',pc='(\\/\\*([^\\*]*[^\\/]*)\\*\\/|\\/\\/[^\\r\\n]*\\r\\n)';
  var reg=new RegExp('('+pc+'|'+ps+'|'+pf+')','ig');
  el.innerHTML=html.replace(reg,function(m){
    /* comment */
    if(m.match(new RegExp(pc,'ig'))){
      return m.replace(new RegExp(pc,'ig'),function(m){
        return '<span class="comment">'+m+'</span>';
      });
    }
    /* string */
    else if(m.match(new RegExp(ps,'ig'))){
      return m.replace(new RegExp(ps,'ig'),function(m){
        return '<span class="string">'+m+'</span>';
      });
    }
    /* functions */
    else if(m.match(new RegExp(pf,'ig'))){
      var f=['var','new','console','function'];
      return m.replace(new RegExp(pf,'ig'),function(m){
        if(f.indexOf(m)>=0){
          return '<span class="param"><b>'+m+'</b></span>';
        }else{return m;}
      });
    }
    /* nothing */
    else{return m;}
  });
}
/* coding php */
function codingPHP(el){
  var html=el.innerHTML,
      ps='(\'[^\']*(\\\\\'[^\']*)+\'|\'[^\']*\'|"[^"]*(\\\\"[^"]*)+"|"[^"]*")',
      pf='([a-z_][a-z0-9_]+)',pv='(\\$[a-z_][a-z0-9_]+)',
      pc='(\\/\\*([^\\*]*[^\\/]*)\\*\\/|\\/\\/[^\\r\\n]*\\r\\n)',
      pt='(\&lt\;\\?(php)?|\\?\&gt\;)';
  var reg=new RegExp('('+pc+'|'+ps+'|'+pv+'|'+pt+'|'+pf+')','ig');
  el.innerHTML=html.replace(reg,function(m){
    /* comment */
    if(m.match(new RegExp(pc,'ig'))){
      return m.replace(new RegExp(pc,'ig'),function(m){
        return '<span class="comment">'+m+'</span>';
      });
    }
    /* string */
    else if(m.match(new RegExp(ps,'ig'))){
      return m.replace(new RegExp(ps,'ig'),function(m){
        return '<span class="string">'+m+'</span>';
      });
    }
    /* variable */
    else if(m.match(new RegExp(pv,'ig'))){
      return m.replace(new RegExp(pv,'ig'),function(m){
        return '<span class="variable">'+m+'</span>';
      });
    }
    /* php tag */
    else if(m.match(new RegExp(pt,'ig'))){
      return m.replace(new RegExp(pt,'ig'),function(m){
        return '<span class="statement"><b>'+m+'</b></span>';
      });
    }
    /* functions */
    else if(m.match(new RegExp(pf,'ig'))){
      var f=['require_once','new','__construct'];
      var c=['object','array','bool','integer','int','mixed','string','void'];
      return m.replace(new RegExp(pf,'ig'),function(m){
        if(f.indexOf(m)>=0){
          return '<span class="param"><b>'+m+'</b></span>';
        }else if(c.indexOf(m)>=0){
          return '<span class="const"><b>'+m+'</b></span>';
        }else{return m;}
      });
    }
    /* nothing */
    else{return m;}
  });
}
/* coding ldb */
function codingLDB(el){
  var html=el.innerHTML.split(/\n/).join('<br />'),
      ps='(\'[^\']*\'|\'[^\']*(\\\\\'[^\']*)+\'|"[^"]*"|"[^"]*(\\\\"[^"]*)+")',
      pp='([a-z0-9_]+=[^\&\\x28\\x29\\x2f]+(\&amp;[a-z0-9_]+=[^\&\\x28\\x29\\x2f]+)+)',
      px='([A-Z]{2,8}(\\s[A-Z]{2,9})?)',pf='([A-Z_]+\\x28)',
      pc='(\\/\\/[^;]*;|#[^;]*;)',ppx='(\\[[a-z0-9_]+\\])';
  var reg=new RegExp('('+pc+'|'+ps+'|'+pp+'|'+ppx+'|'+pf+'|'+px+')','ig');
  el.innerHTML=html.replace(reg,function(m){
    /* comment */
    if(m.match(new RegExp(pc,'ig'))){
      return m.replace(new RegExp(pc,'ig'),function(m){
        return '<span class="comment">'+m+'</span>';
      });
    }
    /* string */
    else if(m.match(new RegExp(ps,'ig'))){
      return m.replace(new RegExp(ps,'ig'),function(m){
        return '<span class="string">'+m+'</span>';
      });
    }
    /* parameter */
    else if(m.match(new RegExp(pp,'ig'))){
      return m.replace(new RegExp(pp,'ig'),function(m){
        return '<span class="param">'+m+'</span>';
      });
    }
    /* parameter-example */
    else if(m.match(new RegExp(ppx,'ig'))){
      return m.replace(new RegExp(ppx,'ig'),function(m){
        return '<span class="param">'+m+'</span>';
      });
    }
    /* function */
    else if(m.match(new RegExp(pf,'ig'))){
      return m.replace(new RegExp(pf,'ig'),function(m){
        return '<span class="const"><b>'+m.substr(0,(m.length-1))+'</b></span>(';
      });
    }
    /* statement */
    else if(m.match(new RegExp(px,'g'))){
      var f=['CREATE DATABASE','DROP DATABASE','ALTER DATABASE','CREATE TABLE','DROP TABLE','ALTER TABLE','TRUNCATE TABLE','SELECT','INSERT','DELETE','UPDATE','SHOW DATABASES','SHOW TABLES','SHOW COLUMNS','INSERT INTO','DELETE FROM','WHERE','ORDER BY','LIMIT','ON','FROM','OR','AND','ASC','DESC','AS'];
      return m.replace(new RegExp(px,'g'),function(m){
        if(f.indexOf(m)>=0){
          return '<span class="statement"><b>'+m+'</b></span>';
        }else{return m;}
      });
    }
    /* nothing */
    else{return m;}
  });
}



















