/* gaino blog async function */
async function gainoBlog(){
  /* prepare the field */
  await prepareField();
  /* clear the storage -- for development only --
   * uncomment this if there's something wrong with script
   * it's gonna wipe all of virtual files that've been stored on storage
   *
  localStorage.clear();//*/
  
  /* exit statement -- for splash screen development only 
   * uncomment this if you wanna modified the splash screen
   *
  if(true){return;}//*/
  
  /* blog config host file
   * we wrote this file in previous section
   */
  const CONFIG_FILE="https://raw.githubusercontent.com/9r3i/mdown.js/mdown/hunter.json";
  
  /**
   * prepare for registered files
   * note: do not change the keys
   * example host:
   * https://raw.githubusercontent.com/9r3i/gaino.js/master
   */
  const REGISTERED_FILES={
    "gaino.js": "https://raw.githubusercontent.com/9r3i/gaino.js/master/gaino.min.js",
    "router.js": "https://raw.githubusercontent.com/9r3i/router.js/master/router.min.js",
    "parser.js": "https://raw.githubusercontent.com/9r3i/parser.js/master/parser.min.js",
    "eloader.css": "https://raw.githubusercontent.com/9r3i/eloader.js/master/eloader.min.css",
    "eloader.js": "https://raw.githubusercontent.com/9r3i/eloader.js/master/eloader.min.js",
    "locale.js": "https://raw.githubusercontent.com/9r3i/locale.js/master/locale.min.js",
    "blog.js": "https://raw.githubusercontent.com/9r3i/blog.js/master/blog.min.js"
  };
  
  /* virtual host file */
  const VIRTUAL_HOST = "https://raw.githubusercontent.com/9r3i/virtual.js/master/virtual.min.js";
  
  /* gaino config -- do not change from this point */
  const GAINO_CONFIG={
    "load": [
      "router.js",
      "parser.js",
      "eloader.css",
      "eloader.js",
      "locale.js",
      "blog.js"
    ],
    "start": {
      "class": "blog",
      "method": "init",
      "args": [
        CONFIG_FILE
      ]
    }
  };
  
  /* standard virtual initialization -- do not change */
  let vname='virtual.js',
  vtag=document.getElementById(vname),
  vscript=localStorage.getItem('virtual/'+vname);
  if(!vscript){
    vscript=await fetch(VIRTUAL_HOST).then(r=>r.text());
    if(!vscript.match(/function\svirtual/)){
      alert('Error: Failed to load virtual.js');
      return;
    }
  }
  /* execute the virtual script */
  vtag.textContent=vscript;
  /* initialize virtual.js with registered files */
  const app=new virtual(REGISTERED_FILES);
  /* save virtual script */
  app.put(vname,vscript);
  /* load gaino file */
  await app.load('gaino.js');
  /* start the gaino app */
  new gaino(app,GAINO_CONFIG);
  /* doing silent self update for virtual.js 
   * uncomment this if you wanna make virtual.js auto-update
   */
  app.files[vname]=VIRTUAL_HOST;
  await app.update(vname);
  /* end-of-script */
}
function prepareField(){
  let tagVirtual=document.createElement('script'),
  tagStyle=document.createElement('style');
  tagVirtual.id='virtual.js';
  tagVirtual.type='text/javascript';
  tagStyle.textContent=splashCSS();
  document.head.append(tagVirtual);
  document.head.append(tagStyle);
  document.body.innerHTML=splashHTML();
}
function splashHTML(){
  return `
<div class="index-splash">
<span>Connecting...</span>
<progress max="100"></progress>
</div>
  `;
}
function splashCSS(){
  return `
body{
  margin:0px;
  padding:0px;
}
.index-splash{
  display:flex;
  align-items:center;
  justify-content:center;
  height:100vh;
  width:100vw;
  margin:0px;
  padding:0px;
  font-family:system-ui;
  background-color:#fff;
  background:linear-gradient(#fff 0%,#bdf 80%,#59d 100%);
}
.index-splash progress{
  font-size:24px;
}
.index-splash span{
  position:absolute;
  margin:-35px 0px 0px;
  font-size:13px;
  color:#777;
  animation:fade 2.3s infinite 0s;
}
@keyframes fade{
  0%{opacity:1;}
  50%{opacity:0.3;}
  100%{opacity:1;}
}
  `;
}
