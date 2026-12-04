
(async function(){
const app=new App,
div=app.div,
doc=app.doc,
pro=app.pro,
sleep=app.sleep,
ui=app.basicUI();
doc('html').dataset.size='22';
doc('html').lang='en-US';
doc().innerHTML='';
doc().append(ui);
app.ui.avatar.style.backgroundImage='url("files/upload/9r3i.jpg")';
app.ui.title.text('MyApp');

//pro({test:'mantap',app});
//await app.alert({test:'mantap',type:typeof doc()});
//let el=div();await app.alert(typeof el.tag);

//app.hero('title','description').clickOn(function(){this.card.remove();});

app.ui.title.text('Login');
app.ui.nav.style.visibility='hidden';
app.ui.avatar.style.visibility='hidden';
let login=app.form();
login.input('email','','Email','email',true);
login.input('password','','Password','password',true);
login.checkbox('remember',[
  {value:'true',text:'Remember me',checked:false},
],'');
login.button('Login');
login.submitOn(async function(data,fdata){
  let mp=new mia,
  urlQuery=mp.buildQuery(data),
  query=mp.parseQuery(urlQuery);
  await app.alert({data,fdata,query,urlQuery,mp});
});


/**
app.title('Form Test');
let form=app.form();
form.input('title','','Title','text',true);
form.textarea('content','','Description',true);
form.datetime(null,null,'Date & Time');
form.select('option',null,'Option',{
  low:'Lower than before',
  normal:'As usual',
  high:'Higher than before',
});
form.radio('radio',[
  {value:'1',text:'One',checked:false},
  {value:'2',text:'Two',checked:false},
  {value:'3',text:'Three',checked:true},
  {value:'4',text:'Four',checked:false},
],'Radio Check');
form.checkbox('check',[
  {value:'1',text:'Hiji',checked:false},
  {value:'2',text:'Dua',checked:false},
  {value:'3',text:'Tilu',checked:true},
  {value:'4',text:'Opat',checked:false},
  {value:'5',text:'Lima',checked:false},
],'Check Box');
form.button('Save');
form.submitOn(async function(data,fdata){
  await app.alert({data,fdata});
});
//*/

/**
let tdata=[
  {id:1,title:'title',content:'description'},
  {id:2,title:'title',content:'description'},
  {id:3,title:'title',content:'description'},
  {id:4,title:'title',content:'description'},
  {id:5,title:'title',content:'description'},
  {id:6,title:'title',content:'description'},
  {id:7,title:'title',content:'description'},
  {id:8,title:'title',content:'description'},
  {id:9,title:'title',content:'description'},
  {id:10,title:'title',content:'description'},
  {id:11,title:'title',content:'description'},
  {id:12,title:'title',content:'description'},
  {id:13,title:'title',content:'description'},
  {id:14,title:'title',content:'description'},
  {id:15,title:'title',content:'description'},
  {id:16,title:'title',content:'description'},
];
app.title('Table Test');
let table=app.table();
table.header('ID','Title','Content','Action');
for(let d of tdata){
  //let btn=table.status('Pending','pending');
  //let btn=table.status('Failed','failed');
  //let btn=table.status('Done','done');
  let btn=table.button('Edit','edit');
  table.row.apply(table,[...Object.values(d),btn]);
}
div('div',{style:'clear:both;'}).appendTo(app.ui.main);
//*/

/**
app.title('Card Test');
app.card('title','description','status');
app.card('title','description','status');
app.card('title','description','status');
//*/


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
