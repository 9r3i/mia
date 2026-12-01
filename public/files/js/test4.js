let jam={
  push:function(){
    return 'this is not what you think it is';
  },
};
(async function(){
  document.body.innerHTML=html();
  
})();
function html(){
  return (`
    <div>${condition()?jam.push():notok()}</div>
  `);
}
function condition(){
  return true;
}
function notok(){
  return 'this is not what i want';
}
function ok(){
  return 'this is ok';
}
