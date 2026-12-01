/* hblog */
;(async function(){
  const replacement=function(text){
    return text;
  },
  isLocal=/^localhost|127\.0\.0\.1$/.test(location.hostname),
  hosts=[
    'http://127.0.0.1:9301/', // --> 0
    'https://9r3i.github.io/mia/public/', // --> 1
    'https://raw.githubusercontent.com/9r3i/mia/master/public/', // --> 2
    'https://rawfo.vercel.app/9r3i/mia/master/public/', // --> 3
  ],
  host=(hosts[isLocal?0:1])+'files/html/',
  getContent=async function(path,nofetch=false){
    if(nofetch){
      return htmlContent(path);
    }
    return await fetch(host+path)
      .then(r=>r.text())
      .catch(e=>'Failed to fetch: '+path);
  },
  route=async function(){
    let path=window.location.hash.substr(1).split('?')[0];
    path=path==''?'home.html':path;
    document.body.innerHTML='Loading...';
    let text=await getContent(path,true);
    document.body.innerHTML=replacement(text);
    let title=document.querySelector('title');
    if(title){title.innerText=path.replace(/\.html$/,'');}
    return true;
  };
  window.addEventListener('popstate',e=>{
    return route();
  },false);
  return route();
})();
function htmlContent(path){
  let content={
    home:`<h1>Welcome to my website</h1>
<p>
This is my first website.<br />
Please visit <a href="#login.html">Login Page</a> to change this file.
</p>
<p>
Monitoring views here --> <a href="?app=monitoring">Views Monitor</a>
</p>
<img src="https://views-olive.vercel.app/?user=sabunjelly&register=github.com/9r3i/views/tree/master&color=51,114,185" />
    `,
    login:`<form>
  <div>
    username: 
  <input type="text" name="username" />  
  </div>
  <div>
    password: 
    <input type="password" name="password" />
  </div>
  <div>
    <input type="submit" />
  </div>
</form>
`,
  };
  path=path.replace(/\.html$/,'');
  return content.hasOwnProperty(path)?content[path]
    :'Failed to fetch: '+path;
}

