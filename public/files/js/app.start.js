
(async function(){
const app=new App,
div=app.div,
doc=app.doc,
pro=app.pro,
sleep=app.sleep,
ui=app.basicUI();
doc('html').dataset.size='22';
doc('html').lang='en-US';
//doc().innerHTML=AppHTML.basicUI;
doc().innerHTML='';
doc().append(ui);
app.ui.avatar.style.backgroundImage='url("files/upload/9r3i.jpg")';
//pro({test:'mantap',el:typeof el.list});
//await app.alert({test:'mantap',type:typeof doc()});
//await app.alert('{test:\'mantap\',type:typeof doc()}');

app.hero('title','description').clickOn(function(){
  this.card.remove();
});
app.card('title','description','status');
app.card('title','description','status');
app.card('title','description','status');



})();

`

`;

/*
  
div('section',{'class':'hero-card'},[
  div('span').text('Welcome back'),
  div('h2').text('Dashboard'),
  div('span').text('Yang takkan pernah terlupakan selamanya dalam hidupku meski hanya sekejap saja.'),
  div('div',{'class':'hero-actions'},[
    div('label',{
      type:'button',
      'for':'confirm-modal-toggle',
      'class':'btn btn-confirm',
    }).text('Confirm'),
    div('label',{
      type:'button',
      'for':'danger-modal-toggle',
      'class':'btn btn-danger'
    }).text('Danger'),
  ]),
  div('div',{'class':'hero-actions'},[
    div('button',{
      type:'button',
      'class':'btn btn-confirm-light'
    }).text('Confirm Test').clickOn(async function(){
      let yes=await app.confirm('Title','Apakah kamu yakin?',true);
      //alert(JSON.stringify(yes));
    }),
  ]),
  div('div',{'class':'hero-actions'},[
    div('button',{
      type:'button',
      'class':'btn btn-confirm-light'
    }).text('Loader Test').clickOn(async function(){
      let loader=app.loader();
      loader.clickOn(function(){
        this.remove();
      });
    }),
  ]),
]).appendTo(app.ui.main);

*/
