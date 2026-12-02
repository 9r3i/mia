let jam={
  push:function(text=''){
    return 'this is not what you think it is --> '+text;
  },
};
(async function(){
  document.body.innerHTML=html();
  
})();
function html(){
  return (`
    <div>${condition()?jam.push`testing aja ini mah`:notok()}</div>
  `);
}
function condition(){
  return true;
}
function notok(){
  return 'this is not what i want';
}
function ok(text=''){
  return 'this is ok --> '+text;
}
console.log(jam.push`testing aja ini mah`);