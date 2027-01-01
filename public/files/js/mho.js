/* MHOutlanders -- garena version -- asia/pacific
 * started download and playing on fryday, december 18th 2026
 * as 9r3i
 */

/* initialize anonymously */
(async function(){
  document.body.innerHTML='';
  //proTable(data,header);
  let proStyle={
    fontSize:'11px',
  },
  {
    coins,
    power_each_monster,
    power_each_star,
    power,
    chapters,
    undergarments,
    fish,
    rank,
    characters,
    buddy,
    ailments,
  }=mhoTableData(),
  header_monster=Object.keys(power_each_monster[0]),
  header_star=Object.keys(power_each_star[0]),
  header_power_tier=Object.keys(power.star_tier_scaling[0]),
  header_power_benchmark=Object.keys(power.monster_benchmarks[0]),
  header_chapter=Object.keys(chapters[0]),
  header_undergarments=Object.keys(undergarments.undergarments[0]);
  proTable(coins,Object.keys(coins[0]),proStyle);
  proTable(power_each_monster,header_monster,proStyle);
  proTable(power_each_star,header_star,proStyle);
  proTable(chapters,header_chapter,proStyle);
  proTable(power.star_tier_scaling,header_power_tier,proStyle);
  proTable(power.monster_benchmarks,header_power_benchmark,proStyle);
  proTable(undergarments.undergarments,header_undergarments,proStyle);
  proTable(fish,Object.keys(fish[0]),proStyle);
  proTable(rank,Object.keys(rank[0]),proStyle);
  proTable(characters,Object.keys(characters[0]),proStyle);
  proTable(buddy,Object.keys(buddy[0]),proStyle);
  proTable(ailments,Object.keys(ailments[0]),proStyle);
  proTable(expData(50),['rank','exp','note','exp-go','days'],proStyle);
})();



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

/* table data */
function mhoTableData(){
let coins=[
  {
    "currency_name": "Zenny",
    "primary_source": "Hunts, quests, events",
    "main_use": "Forging, upgrades, basic supplies"
  },
  {
    "currency_name": "Rutacoin",
    "primary_source": "Dailies, Monster Challenges, Field Studies",
    "main_use": "Recruitment Contracts, Energy, Rename Cards"
  },
  {
    "currency_name": "Crimson Crest Coin",
    "primary_source": "Real-money top-ups",
    "main_use": "Bundles, Wish pulls, premium cosmetics"
  },
  {
    "currency_name": "Style Coin",
    "primary_source": "Duplicate layered armor/skins",
    "main_use": "Style Crates in Tailor Exchange"
  },
  {
    "currency_name": "Radiant Coin",
    "primary_source": "Seasonal events, Monster Challenges",
    "main_use": "Season Shop (layered armor, Apex Passes)"
  },
  {
    "currency_name": "Chronicle Coin",
    "primary_source": "Hero's Journey quests",
    "main_use": "Item Exchange (Featured Contracts, Pyro unlock)"
  },
  {
    "currency_name": "Research Points",
    "primary_source": "Melding unwanted items and materials",
    "main_use": "Style Crates, gifts, crafting materials"
  },
  {
    "currency_name": "Recruitment Contracts",
    "primary_source": "Rutacoin exchange (150 each), events, Season Shop",
    "main_use": "Summoning Adventurers and Buddies"
  },
  {
    "currency_name": "Guild Emblems",
    "primary_source": "Guild activities and contribution tasks",
    "main_use": "Guild Shop exchanges"
  },
  {
    "currency_name": "Supply Vouchers",
    "primary_source": "Daily/weekly missions and activity milestones",
    "main_use": "Exchange shop consumables and upgrade items"
  }
],
power_each_monster=[
  {
    "first_story_encounter": "Chapter 1",
    "monster": "Great Jagras",
    "category": "Regular",
    "weakness": "Fire",
    "weak_points": ["Head", "Belly"],
    "recommended_power_benchmarks": "779 - 1,100 (1*–2*) | Scales with Free Hunt star tier"
  },
  {
    "first_story_encounter": "Chapter 1",
    "monster": "Kulu-Ya-Ku",
    "category": "Regular",
    "weakness": "Water",
    "weak_points": ["Head"],
    "recommended_power_benchmarks": "1,200 - 1,700 (2*) | Scales with Free Hunt star tier"
  },
  {
    "first_story_encounter": "Chapter 1",
    "monster": "Pukei-Pukei",
    "category": "Regular",
    "weakness": "Thunder",
    "weak_points": ["Head"],
    "recommended_power_benchmarks": "1,800 - 2,300 (3*) | Scales with Free Hunt star tier"
  },
  {
    "first_story_encounter": "Chapter 1",
    "monster": "Great Girros",
    "category": "Regular",
    "weakness": "Fire",
    "weak_points": ["Head"],
    "recommended_power_benchmarks": "1,800 - 2,300 (3*) | Scales with Free Hunt star tier"
  },
  {
    "first_story_encounter": "Chapter 2",
    "monster": "Jyuratodus",
    "category": "Regular",
    "weakness": "Thunder",
    "weak_points": ["Head"],
    "recommended_power_benchmarks": "1,200 - 1,700 (2* Story)"
  },
  {
    "first_story_encounter": "Chapter 2",
    "monster": "Barroth",
    "category": "Regular",
    "weakness": "Water",
    "weak_points": ["Forelegs"],
    "recommended_power_benchmarks": "1,200 - 1,700 (2* Ecological Rank 2)"
  },
  {
    "first_story_encounter": "Chapter 2",
    "monster": "Anjanath",
    "category": "Regular",
    "weakness": "Water",
    "weak_points": ["Head", "Throat (Enraged)"],
    "recommended_power_benchmarks": "1,800 - 2,300 (3* Story / Ecological Rank 3)"
  },
  {
    "first_story_encounter": "Chapter 2",
    "monster": "Radiant Rathian",
    "category": "Radiant Species",
    "weakness": "Thunder",
    "weak_points": ["Head", "Tail (Enraged)"],
    "recommended_power_benchmarks": "2,400 - 2,900 (4* Chapter 2) | 6,397 - 14,360 (Weekly Radiant Hunt)"
  },
  {
    "first_story_encounter": "Chapter 3",
    "monster": "Radiant Great Jagras",
    "category": "Radiant Species",
    "weakness": "Fire",
    "weak_points": ["Head", "Forearms", "Glowing Belly"],
    "recommended_power_benchmarks": "2,400 - 2,900 (4* Story / Free Hunt I)"
  },
  {
    "first_story_encounter": "Chapter 3",
    "monster": "Radiant Pukei-Pukei",
    "category": "Radiant Species",
    "weakness": "Thunder",
    "weak_points": ["Head", "Tail"],
    "recommended_power_benchmarks": "2,500 - 2,900 (4* Story) | 6,179+ (9* Free Hunt III)"
  },
  {
    "first_story_encounter": "Chapter 3",
    "monster": "Tobi-Kadachi",
    "category": "Regular",
    "weakness": "Water / Fire / Ice",
    "weak_points": ["Tail"],
    "recommended_power_benchmarks": "2,900 (5* Story) | 6,179 (Difficulty III Free Hunt) | 8,000+ (11* IV)"
  },
  {
    "first_story_encounter": "Chapter 3",
    "monster": "Radiant Anjanath",
    "category": "Radiant Species",
    "weakness": "Water",
    "weak_points": ["Head", "Throat (Enraged)"],
    "recommended_power_benchmarks": "2,900 (5* Story) | 6,397 - 14,360 (10* Free Hunt / Radiant Hunt)"
  },
  {
    "first_story_encounter": "Chapter 4",
    "monster": "Radiant Kulu-Ya-Ku",
    "category": "Radiant Species",
    "weakness": "Water",
    "weak_points": ["Head"],
    "recommended_power_benchmarks": "3,524 (6* Story) | 6,179 (Difficulty III Free Hunt)"
  },
  {
    "first_story_encounter": "Chapter 4",
    "monster": "Radiant Barroth",
    "category": "Radiant Species",
    "weakness": "Water",
    "weak_points": ["Forelegs"],
    "recommended_power_benchmarks": "3,524 (6* Story / Free Hunt II) | 6,179+ (9*)"
  },
  {
    "first_story_encounter": "Chapter 4",
    "monster": "Radiant Jyuratodus",
    "category": "Radiant Species",
    "weakness": "Thunder",
    "weak_points": ["Head"],
    "recommended_power_benchmarks": "4,775 (6*–7* Story)"
  },
  {
    "first_story_encounter": "Chapter 4",
    "monster": "Rathian",
    "category": "Regular",
    "weakness": "Dragon",
    "weak_points": ["Head"],
    "recommended_power_benchmarks": "4,775 (6*–7* Story)"
  },
  {
    "first_story_encounter": "Chapter 4",
    "monster": "Rathalos",
    "category": "Regular",
    "weakness": "Dragon",
    "weak_points": ["Head"],
    "recommended_power_benchmarks": "4,790 (7* Story)"
  },
  {
    "first_story_encounter": "Chapter 5",
    "monster": "Diablos",
    "category": "Regular",
    "weakness": "Ice",
    "weak_points": ["Head", "Belly", "Wings"],
    "recommended_power_benchmarks": "5,200 - 6,500 (Chapter 5 / Difficulty III)"
  },
  {
    "first_story_encounter": "Chapter 5",
    "monster": "Radiant Great Girros",
    "category": "Radiant Species",
    "weakness": "Fire",
    "weak_points": ["Head"],
    "recommended_power_benchmarks": "4,800 - 6,000+ (Chapter 5 / Difficulty III)"
  },
  {
    "first_story_encounter": "Chapter 5",
    "monster": "Radobaan",
    "category": "Regular",
    "weakness": "Dragon / Ice",
    "weak_points": ["Head"],
    "recommended_power_benchmarks": "5,000 - 6,200 (Chapter 5 / Difficulty III)"
  },
  {
    "first_story_encounter": "Chapter 5",
    "monster": "Radiant Tobi-Kadachi",
    "category": "Radiant Species",
    "weakness": "Water",
    "weak_points": ["Tail"],
    "recommended_power_benchmarks": "5,200 - 6,500+ (Chapter 5 / Difficulty III)"
  },
  {
    "first_story_encounter": "Chapter 5",
    "monster": "Odogaron",
    "category": "Regular",
    "weakness": "Ice",
    "weak_points": ["Head"],
    "recommended_power_benchmarks": "5,200 - 6,500 (Chapter 5 / Difficulty III)"
  },
  {
    "first_story_encounter": "Chapter 6",
    "monster": "Tzitzi-Ya-Ku",
    "category": "Regular",
    "weakness": "Thunder / Ice",
    "weak_points": ["Photophore"],
    "recommended_power_benchmarks": "6,000 - 7,500 (Chapter 6)"
  },
  {
    "first_story_encounter": "Chapter 6",
    "monster": "Paolumu",
    "category": "Regular",
    "weakness": "Fire",
    "weak_points": ["Head", "Neck Pouch"],
    "recommended_power_benchmarks": "6,000 - 7,500 (Chapter 6)"
  },
  {
    "first_story_encounter": "Chapter 6",
    "monster": "Legiana",
    "category": "Regular",
    "weakness": "Thunder",
    "weak_points": ["Head"],
    "recommended_power_benchmarks": "6,500 - 8,500 (Chapter 6)"
  },
  {
    "first_story_encounter": "Chapter 6",
    "monster": "Pink Rathian",
    "category": "Subspecies",
    "weakness": "Dragon",
    "weak_points": ["Head"],
    "recommended_power_benchmarks": "6,000 - 8,500+ (Chapter 6 / High-Tier Free Hunt)"
  },
  {
    "first_story_encounter": "Chapter 6 / Apex Challenge (AR 40+)",
    "monster": "Ruger Aidal",
    "category": "Elder Dragon (Radiant)",
    "weakness": "Elemental / Apex Counter",
    "weak_points": ["Head"],
    "recommended_power_benchmarks": "8,000 - 15,000+ (Story Finale & Weekly Apex Challenge)"
  },
  {
    "first_story_encounter": "Endgame / High-Tier Free Hunt",
    "monster": "Black Diablos",
    "category": "Subspecies",
    "weakness": "Ice",
    "weak_points": ["Head", "Belly", "Wings"],
    "recommended_power_benchmarks": "7,500 - 12,000+ (Difficulty III–V Free Hunt)"
  },
  {
    "first_story_encounter": "Endgame / Radiant Hunt",
    "monster": "Radiant Rathalos",
    "category": "Radiant Species",
    "weakness": "Dragon / Thunder",
    "weak_points": ["Head"],
    "recommended_power_benchmarks": "6,397 - 14,360 (Weekly Radiant Hunt)"
  },
  {
    "first_story_encounter": "Endgame / Radiant Hunt",
    "monster": "Radiant Radobaan",
    "category": "Radiant Species",
    "weakness": "Dragon / Ice",
    "weak_points": ["Head"],
    "recommended_power_benchmarks": "6,397 - 14,360 (Weekly Radiant Hunt)"
  },
  {
    "first_story_encounter": "Endgame / Radiant Hunt",
    "monster": "Radiant Diablos",
    "category": "Radiant Species",
    "weakness": "Ice",
    "weak_points": ["Head", "Belly", "Wings"],
    "recommended_power_benchmarks": "6,397 - 14,360 (Weekly Radiant Hunt)"
  },
  {
    "first_story_encounter": "Limited Hunting Event",
    "monster": "Kushala Daora",
    "category": "Elder Dragon",
    "weakness": "Thunder / Dragon",
    "weak_points": ["Head"],
    "recommended_power_benchmarks": "10,000 - 15,000+ (Event Challenge)"
  },
  {
    "first_story_encounter": "Limited Hunting Event",
    "monster": "Nergigante",
    "category": "Elder Dragon",
    "weakness": "Thunder / Dragon",
    "weak_points": ["Head", "White Spikes"],
    "recommended_power_benchmarks": "10,000 - 16,000+ (Event Challenge)"
  }
],
power_each_star=[
  {
    "star": "1*",
    "difficulty_tier": "Difficulty I",
    "recommended_power": "779 - 1,100",
    "example_hunts": ["Entry 1* Hunt Request", "Early Great Jagras"]
  },
  {
    "star": "2*",
    "difficulty_tier": "Difficulty I",
    "recommended_power": "1,200 - 1,700",
    "example_hunts": ["Ecological Rank 2 Barroth", "Early Kulu-Ya-Ku"]
  },
  {
    "star": "3*",
    "difficulty_tier": "Difficulty I",
    "recommended_power": "1,800 - 2,300",
    "example_hunts": ["Anjanath (Chapter 2)", "Pukei-Pukei"]
  },
  {
    "star": "4*",
    "difficulty_tier": "Difficulty I",
    "recommended_power": "2,400 - 2,900",
    "example_hunts": ["Radiant Great Jagras I", "Radiant Rathian (Chapter 2)"]
  },
  {
    "star": "5*",
    "difficulty_tier": "Difficulty II",
    "recommended_power": "2,900 - 3,400",
    "example_hunts": ["Tobi-Kadachi", "Radiant Anjanath"]
  },
  {
    "star": "6*",
    "difficulty_tier": "Difficulty II",
    "recommended_power": "3,524 - 4,775",
    "example_hunts": ["Radiant Barroth II", "Radiant Kulu-Ya-Ku", "Radiant Jyuratodus"]
  },
  {
    "star": "7*",
    "difficulty_tier": "Difficulty II",
    "recommended_power": "4,775 - 5,100",
    "example_hunts": ["Rathian", "Rathalos"]
  },
  {
    "star": "8*",
    "difficulty_tier": "Difficulty III",
    "recommended_power": "5,200 - 6,179",
    "example_hunts": ["Radiant Anjanath (8*)", "Difficulty III Free Hunts"]
  },
  {
    "star": "9*",
    "difficulty_tier": "Difficulty III",
    "recommended_power": "6,179 - 6,800",
    "example_hunts": ["Radiant Pukei-Pukei III", "Ecological Rank Radiant Barroth"]
  },
  {
    "star": "10*",
    "difficulty_tier": "Difficulty III / Endgame",
    "recommended_power": "6,397 - 7,800",
    "example_hunts": ["Radiant Anjanath III", "Base Weekly Radiant Hunt"]
  },
  {
    "star": "11*",
    "difficulty_tier": "Difficulty IV / Endgame",
    "recommended_power": "8,000 - 9,500",
    "example_hunts": ["Tobi-Kadachi IV", "Difficulty IV Free Hunts"]
  },
  {
    "star": "12*",
    "difficulty_tier": "Difficulty IV - V / Endgame",
    "recommended_power": "9,500 - 11,000",
    "example_hunts": ["High-tier Radiant Monsters", "Difficulty V Free Hunts"]
  },
  {
    "star": "13*",
    "difficulty_tier": "Difficulty V - VI / Endgame",
    "recommended_power": "11,000 - 12,500",
    "example_hunts": ["Difficulty VI Free Hunts", "Apex & Elder Hunts"]
  },
  {
    "star": "14*",
    "difficulty_tier": "Endgame",
    "recommended_power": "12,500 - 14,360",
    "example_hunts": ["Weekly Radiant Hunt (Max Advanced Challenges)"]
  },
  {
    "star": "15*",
    "difficulty_tier": "Endgame (Ecological Rank 10)",
    "recommended_power": "13,500 - 15,000+",
    "example_hunts": ["Ecological Rank 10 Field Hunts (AR 55+)"]
  },
  {
    "star": "16*",
    "difficulty_tier": "Endgame (Ecological Rank 10 Cap)",
    "recommended_power": "14,500 - 16,000+",
    "example_hunts": ["Max Cap Field Monsters (AR 55+)"]
  }
],
power={
  "star_tier_scaling": [
    {
      "star_range": "1* - 4*",
      "progression_stage": "Early Game",
      "difficulty_tier": "Difficulty I",
      "recommended_power_range": "779 - 2,900",
      "notes": "Starts at 779 for entry-level 1* hunts and climbs toward ~2,500–2,900 for 4* hunts like Radiant Great Jagras."
    },
    {
      "star_range": "5* - 7*",
      "progression_stage": "Mid Game",
      "difficulty_tier": "Difficulty II",
      "recommended_power_range": "2,900 - 4,790",
      "notes": "Varies by species (e.g., 5* Tobi-Kadachi at 2,900, 6* Radiant Barroth at 3,524, Rathalos at 4,790)."
    },
    {
      "star_range": "8* - 10*",
      "progression_stage": "Late Mid-Game",
      "difficulty_tier": "Difficulty III",
      "recommended_power_range": "5,200 - 7,500+",
      "notes": "Difficulty III Free Hunts start around 6,179; entry-level weekly Radiant Hunts start at 6,397."
    },
    {
      "star_range": "11* - 16*",
      "progression_stage": "Endgame",
      "difficulty_tier": "Difficulty IV - VI & Apex",
      "recommended_power_range": "8,000 - 16,000+",
      "notes": "Top weekly Radiant Hunts reach 14,360; Ecological Rank 10 (AR 55) unlocks up to 16* field hunts."
    }
  ],
  "monster_benchmarks": [
    {
      "monster_or_hunt": "Entry 1* Hunt Request",
      "star_rating": "1*",
      "difficulty_tier": "Difficulty I",
      "recommended_power": 779
    },
    {
      "monster_or_hunt": "Tobi-Kadachi",
      "star_rating": "5*",
      "difficulty_tier": "Difficulty II",
      "recommended_power": 2900
    },
    {
      "monster_or_hunt": "Radiant Anjanath",
      "star_rating": "5*",
      "difficulty_tier": "Difficulty II",
      "recommended_power": 2900
    },
    {
      "monster_or_hunt": "Radiant Barroth",
      "star_rating": "6*",
      "difficulty_tier": "Difficulty II",
      "recommended_power": 3524
    },
    {
      "monster_or_hunt": "Rathian",
      "star_rating": "6* - 7*",
      "difficulty_tier": "Difficulty II",
      "recommended_power": 4775
    },
    {
      "monster_or_hunt": "Radiant Jyuratodus",
      "star_rating": "6* - 7*",
      "difficulty_tier": "Difficulty II",
      "recommended_power": 4775
    },
    {
      "monster_or_hunt": "Rathalos",
      "star_rating": "7*",
      "difficulty_tier": "Difficulty II",
      "recommended_power": 4790
    },
    {
      "monster_or_hunt": "Difficulty III Free Hunts (Tobi-Kadachi / Radiant Kulu-Ya-Ku)",
      "star_rating": "8* - 10*",
      "difficulty_tier": "Difficulty III",
      "recommended_power": 6179
    },
    {
      "monster_or_hunt": "Weekly Radiant Hunt (Base to Max Advanced Challenges)",
      "star_rating": "10* - 14*",
      "difficulty_tier": "Endgame",
      "recommended_power": "6,397 - 14,360"
    },
    {
      "monster_or_hunt": "Ecological Rank 10 Field Hunts",
      "star_rating": "15* - 16*",
      "difficulty_tier": "Endgame",
      "recommended_power": "13,000 - 16,000+"
    }
  ]
},
chapters=[
  {
    "chapter": 1,
    "title": "In Pursuit of the Aurora's Chosen",
    "adventure_rank_gate": "AR 5 (mid-chapter)",
    "ecological_rank_gate": "New Adventurer IV / Aspiring Adventurer I",
    "key_story_bosses": [
      "Great Jagras",
      "Kulu-Ya-Ku",
      "Pukei-Pukei",
      "Great Girros"
    ]
  },
  {
    "chapter": 2,
    "title": "Blazing Pursuit",
    "adventure_rank_gate": "AR 17",
    "ecological_rank_gate": "Ecological Rank 2",
    "key_story_bosses": [
      "Jyuratodus",
      "Barroth",
      "Anjanath",
      "Radiant Rathian"
    ]
  },
  {
    "chapter": 3,
    "title": "The Engraved End",
    "adventure_rank_gate": "AR 22",
    "ecological_rank_gate": "Ecological Rank 3 (Trusted Leader II)",
    "key_story_bosses": [
      "Radiant Great Jagras",
      "Radiant Pukei-Pukei",
      "Tobi-Kadachi",
      "Radiant Anjanath"
    ]
  },
  {
    "chapter": 4,
    "title": "Toward the Light",
    "adventure_rank_gate": "AR 29 (to unlock Ch. 5)",
    "ecological_rank_gate": "Ecological Rank 4 (Trusted Leader III)",
    "key_story_bosses": [
      "Radiant Kulu-Ya-Ku",
      "Radiant Barroth",
      "Radiant Jyuratodus",
      "Rathian",
      "Rathalos"
    ]
  },
  {
    "chapter": 5,
    "title": "To the End of the Sands",
    "adventure_rank_gate": "AR 32 (to unlock Ch. 6)",
    "ecological_rank_gate": "Trusted Leader IV",
    "key_story_bosses": [
      "Diablos",
      "Radiant Great Girros",
      "Radobaan",
      "Radiant Tobi-Kadachi",
      "Odogaron"
    ]
  },
  {
    "chapter": 6,
    "title": "Crimson Dusk",
    "adventure_rank_gate": "AR 40 (post-story Ruger Aidal Apex)",
    "ecological_rank_gate": "Elite Hunter tiers",
    "key_story_bosses": [
      "Tzitzi-Ya-Ku",
      "Paolumu",
      "Legiana",
      "Pink Rathian",
      "Ruger Aidal"
    ]
  }
],
undergarments={
  "game": "Monster Hunter Outlanders",
  "category": "Survival Tools - Environmental Undergarments",
  "crafting_path": "Craft > Tools > Survival",
  "equip_path": "Item Pouch > Equip Tools",
  "undergarments": [
    {
      "name": "Heat-Resistant Undergarment",
      "tier": "Base",
      "element_or_hazard": "Heat",
      "unlock_and_research": "Survival > Heat Resistance (Lv. 1)",
      "crafting_materials": [
        { "item": "Jyuratodus Shell", "quantity": 1 },
        { "item": "Iron Ore", "quantity": 1 }
      ],
      "effect": "Nullifies gradual HP drain in hot areas (e.g., Searing Plains)."
    },
    {
      "name": "Advanced Heat-Resistant Undergarment",
      "tier": "Advanced",
      "element_or_hazard": "Heat",
      "unlock_and_research": "Survival > Heat Resistance (Lv. 2)",
      "crafting_materials": [
        { "item": "Jyuratodus Shell II", "quantity": 1 },
        { "item": "Machalite Ore", "quantity": 1 }
      ],
      "effect": "Nullifies heat and preserves a small portion of recoverable red health when hit."
    },
    {
      "name": "Cold-Resistant Undergarment",
      "tier": "Base",
      "element_or_hazard": "Cold",
      "unlock_and_research": "Complete 'The Sun over the Golden Expanse' > Cold Resistance (Lv. 1)",
      "crafting_materials": [
        { "item": "Anjanath Pelt I", "quantity": 1 },
        { "item": "Iron Ore", "quantity": 1 }
      ],
      "effect": "Nullifies max stamina reduction in cold areas (e.g., Mistwood) and storms."
    },
    {
      "name": "Advanced Cold-Resistant Undergarment",
      "tier": "Advanced",
      "element_or_hazard": "Cold",
      "unlock_and_research": "Survival > Cold Resistance (Lv. 2)",
      "crafting_materials": null,
      "materials_note": "Check in-game crafting menu (Lv. 2 Research)",
      "effect": "Nullifies cold effects and increases maximum stamina while in the cold."
    },
    {
      "name": "Sand-Resistant Undergarment",
      "tier": "Base",
      "element_or_hazard": "Blowing Dust",
      "unlock_and_research": "Complete Fianna's 'Sandstorm Countermeasures' request",
      "crafting_materials": [
        { "item": "Barroth Ridge I", "quantity": 1 },
        { "item": "Iron Ore", "quantity": 1 }
      ],
      "effect": "Nullifies Blowing Dust movement slowdowns in desert regions."
    },
    {
      "name": "Advanced Sand-Resistant Undergarment",
      "tier": "Advanced",
      "element_or_hazard": "Sandstorms",
      "unlock_and_research": "Survival > Sand Resistance (Lv. 2)",
      "crafting_materials": [
        { "item": "Barroth Ridge II", "quantity": 1 },
        { "item": "Machalite Ore", "quantity": 1 }
      ],
      "effect": "Nullifies full Sandstorms that severely slow movement."
    },
    {
      "name": "Wind-Resistant Undergarment",
      "tier": "Base",
      "element_or_hazard": "Strong Wind",
      "unlock_and_research": "Complete 'Dawn Against Disaster' > Wind Resistance (Lv. 1)",
      "crafting_materials": [
        { "item": "Jyuratodus Shell I", "quantity": 1 },
        { "item": "Iron Ore", "quantity": 1 }
      ],
      "effect": "Nullifies Strong Wind stamina drain in the Grand Archipelago."
    },
    {
      "name": "Advanced Wind-Resistant Undergarment",
      "tier": "Advanced",
      "element_or_hazard": "Strong Wind & Spore Wind",
      "unlock_and_research": "Survival > Wind Resistance (Lv. 2)",
      "crafting_materials": [
        { "item": "Barroth Ridge II", "quantity": 1 },
        { "item": "Machalite Ore", "quantity": 1 }
      ],
      "effect": "Nullifies Strong Winds and prevents Sleep buildup from Spore Winds."
    },
    {
      "name": "Light-Resistant Undergarment",
      "tier": "Base",
      "element_or_hazard": "Radiant Mist",
      "unlock_and_research": "Complete 'The Border Between Light and Darkness' > Light Resistance (Lv. 1)",
      "crafting_materials": [
        { "item": "Radiant Great Girros Hide III", "quantity": 1 },
        { "item": "Iron Ore", "quantity": 1 }
      ],
      "effect": "Nullifies Radiant Mist in the Rotfall Abyss (stops Blazing Particles while running)."
    },
    {
      "name": "Advanced Light-Resistant Undergarment",
      "tier": "Advanced",
      "element_or_hazard": "Radiant Mist, Ultraviolet Mist & Blazing Mist",
      "unlock_and_research": "Survival > Light Resistance (Lv. 2)",
      "crafting_materials": null,
      "materials_note": "Check in-game crafting menu (Lv. 2 Research)",
      "effect": "Nullifies Radiant Mist, Blastblight in Ultraviolet Mist, and clumps of Blazing Mist."
    }
  ],
  "total_confirmed_materials": [
    { "item": "Iron Ore", "quantity": 5 },
    { "item": "Machalite Ore", "quantity": 3 },
    { "item": "Barroth Ridge II", "quantity": 2 },
    { "item": "Jyuratodus Shell", "quantity": 1 },
    { "item": "Jyuratodus Shell I", "quantity": 1 },
    { "item": "Jyuratodus Shell II", "quantity": 1 },
    { "item": "Anjanath Pelt I", "quantity": 1 },
    { "item": "Barroth Ridge I", "quantity": 1 },
    { "item": "Radiant Great Girros Hide III", "quantity": 1 }
  ]
},
fish=[
  {
    "base_fish": "Scarlet Blossomfish",
    "has_great_variant": true,
    "great_variant_name": "Great Scarlet Blossomfish",
    "base_rarity": 1,
    "great_rarity": 2,
    "required_bait": "Fake Lure",
    "regions": [
      "Giantwood Locale",
      "Searing Plains"
    ],
    "notes": null
  },
  {
    "base_fish": "Whetfish",
    "has_great_variant": true,
    "great_variant_name": "Great Whetfish",
    "base_rarity": 1,
    "great_rarity": 2,
    "required_bait": "Fake Lure",
    "regions": [
      "Giantwood Locale",
      "Searing Plains",
      "Rotfall Abyss"
    ],
    "notes": null
  },
  {
    "base_fish": "Sushifish",
    "has_great_variant": true,
    "great_variant_name": "Great Sushifish",
    "base_rarity": 1,
    "great_rarity": 2,
    "required_bait": "Fake Lure",
    "regions": [
      "Giantwood Locale",
      "Searing Plains"
    ],
    "notes": null
  },
  {
    "base_fish": "Goldenfry",
    "has_great_variant": true,
    "great_variant_name": "Great Goldenfry",
    "base_rarity": 2,
    "great_rarity": 3,
    "required_bait": "Gunpowderfish Bait",
    "regions": [
      "Giantwood Locale",
      "Searing Plains"
    ],
    "notes": null
  },
  {
    "base_fish": "Bubblefish",
    "has_great_variant": true,
    "great_variant_name": "Great Bubblefish",
    "base_rarity": 2,
    "great_rarity": 3,
    "required_bait": "Gunpowderfish Bait",
    "regions": [
      "Giantwood Locale",
      "Searing Plains"
    ],
    "notes": null
  },
  {
    "base_fish": "Goldenfish",
    "has_great_variant": true,
    "great_variant_name": "Great Goldenfish",
    "base_rarity": 2,
    "great_rarity": 3,
    "required_bait": "Goldenfish Bait",
    "regions": [
      "Giantwood Locale",
      "Rotfall Abyss"
    ],
    "notes": null
  },
  {
    "base_fish": "Platinumfish",
    "has_great_variant": true,
    "great_variant_name": "Great Platinumfish",
    "base_rarity": 2,
    "great_rarity": 3,
    "required_bait": "Goldenfish Bait",
    "regions": [
      "Giantwood Locale"
    ],
    "notes": null
  },
  {
    "base_fish": "Burst Arowana",
    "has_great_variant": true,
    "great_variant_name": "Great Burst Arowana",
    "base_rarity": 2,
    "great_rarity": 3,
    "required_bait": "Arowana Bait",
    "regions": [
      "Giantwood Locale",
      "Searing Plains",
      "Rotfall Abyss"
    ],
    "notes": null
  },
  {
    "base_fish": "Bomb Arowana",
    "has_great_variant": true,
    "great_variant_name": "Great Bomb Arowana",
    "base_rarity": 2,
    "great_rarity": 3,
    "required_bait": "Arowana Bait",
    "regions": [
      "Giantwood Locale",
      "Searing Plains",
      "Rotfall Abyss"
    ],
    "notes": null
  },
  {
    "base_fish": "Gastronome Tuna",
    "has_great_variant": true,
    "great_variant_name": "Great Gastronome Tuna",
    "base_rarity": 3,
    "great_rarity": 4,
    "required_bait": "Baitbug",
    "regions": [
      "Giantwood Locale",
      "Searing Plains",
      "Rotfall Abyss"
    ],
    "notes": null
  },
  {
    "base_fish": "King Spearfish",
    "has_great_variant": true,
    "great_variant_name": "Great King Marlin",
    "base_rarity": 3,
    "great_rarity": 4,
    "required_bait": "Baitbug",
    "regions": [
      "Giantwood Locale"
    ],
    "notes": null
  },
  {
    "base_fish": "Starrycanth",
    "has_great_variant": false,
    "great_variant_name": null,
    "base_rarity": 4,
    "great_rarity": null,
    "required_bait": "Baitbug",
    "regions": [
      "Rotfall Abyss"
    ],
    "notes": "Starry nights only"
  }
],
rank=[
  {
    "ecological_rank": 1,
    "adventurer_rank_req": null,
    "keepsake_cap": 30,
    "buddy_cap": 20,
    "monster_star_cap": 1,
    "hunt_requests_unlocked": []
  },
  {
    "ecological_rank": 2,
    "adventurer_rank_req": 15,
    "keepsake_cap": 30,
    "buddy_cap": 30,
    "monster_star_cap": 2,
    "hunt_requests_unlocked": []
  },
  {
    "ecological_rank": 3,
    "adventurer_rank_req": 20,
    "keepsake_cap": 40,
    "buddy_cap": 40,
    "monster_star_cap": 4,
    "hunt_requests_unlocked": [
      "Difficulty II"
    ]
  },
  {
    "ecological_rank": 4,
    "adventurer_rank_req": 25,
    "keepsake_cap": 50,
    "buddy_cap": 50,
    "monster_star_cap": 6,
    "hunt_requests_unlocked": [
      "Difficulty III"
    ]
  },
  {
    "ecological_rank": 5,
    "adventurer_rank_req": 30,
    "keepsake_cap": 60,
    "buddy_cap": 60,
    "monster_star_cap": 8,
    "hunt_requests_unlocked": [
      "Difficulty IV",
      "Visage Diff. III"
    ]
  },
  {
    "ecological_rank": 6,
    "adventurer_rank_req": 35,
    "keepsake_cap": 70,
    "buddy_cap": 60,
    "monster_star_cap": 10,
    "hunt_requests_unlocked": [
      "Difficulty V"
    ]
  },
  {
    "ecological_rank": 7,
    "adventurer_rank_req": 40,
    "keepsake_cap": 70,
    "buddy_cap": 70,
    "monster_star_cap": 11,
    "hunt_requests_unlocked": [
      "Difficulty V (Buddy mats)"
    ]
  },
  {
    "ecological_rank": 8,
    "adventurer_rank_req": 45,
    "keepsake_cap": 80,
    "buddy_cap": 70,
    "monster_star_cap": 12,
    "hunt_requests_unlocked": [
      "Visage Diff. IV"
    ]
  },
  {
    "ecological_rank": 9,
    "adventurer_rank_req": 50,
    "keepsake_cap": 80,
    "buddy_cap": 70,
    "monster_star_cap": 13,
    "hunt_requests_unlocked": [
      "Visage Diff. V"
    ]
  },
  {
    "ecological_rank": 10,
    "adventurer_rank_req": 55,
    "keepsake_cap": 80,
    "buddy_cap": 80,
    "monster_star_cap": 16,
    "hunt_requests_unlocked": [
      "Difficulty V: Marathon Hunt"
    ]
  }
],
characters=[
  {
    "adventurer": "Fated Adventurer",
    "rarity": "SSR",
    "class_role": "Any",
    "weapon": "Any (all 8 weapon types)",
    "element": "Any"
  },
  {
    "adventurer": "Yumia",
    "rarity": "SSR",
    "class_role": "Assault",
    "weapon": "Charge Blade",
    "element": "Dragon"
  },
  {
    "adventurer": "Vitrana",
    "notes": "Season 1 Phase 2",
    "rarity": "SSR",
    "class_role": "Assault",
    "weapon": "Lance",
    "element": "Ice"
  },
  {
    "adventurer": "Freya",
    "rarity": "SSR",
    "class_role": "Disruptor",
    "weapon": "Great Sword",
    "element": "Fire"
  },
  {
    "adventurer": "Pyro",
    "rarity": "SSR",
    "class_role": "Assault",
    "weapon": "Great Sword",
    "element": "Dragon"
  },
  {
    "adventurer": "Midori",
    "rarity": "SSR",
    "class_role": "Assault",
    "weapon": "Long Sword",
    "element": "Fire"
  },
  {
    "adventurer": "Keres",
    "rarity": "SSR",
    "class_role": "Disruptor",
    "weapon": "Dual Blades",
    "element": "Dragon"
  },
  {
    "adventurer": "Haze",
    "rarity": "SSR",
    "class_role": "Support",
    "weapon": "Dual Blades",
    "element": "Thunder"
  },
  {
    "adventurer": "Arkaya",
    "rarity": "SSR",
    "class_role": "Support",
    "weapon": "Lance",
    "element": "Dragon"
  },
  {
    "adventurer": "Rhodes",
    "rarity": "SSR",
    "class_role": "Assault",
    "weapon": "Hammer",
    "element": "Ice"
  },
  {
    "adventurer": "Pepper",
    "rarity": "SSR",
    "class_role": "Disruptor",
    "weapon": "Heavy Bowgun",
    "element": "Water"
  },
  {
    "adventurer": "Stylia",
    "rarity": "SSR",
    "class_role": "Support",
    "weapon": "Bow",
    "element": "Ice"
  },
  {
    "adventurer": "Luka",
    "rarity": "SSR",
    "class_role": "Assault",
    "weapon": "Bow",
    "element": "Thunder"
  },
  {
    "adventurer": "Ryunosuke",
    "rarity": "SR",
    "class_role": "Support",
    "weapon": "Long Sword",
    "element": "Fire"
  },
  {
    "adventurer": "Raya",
    "rarity": "SR",
    "class_role": "Disruptor",
    "weapon": "Dual Blades",
    "element": "Fire"
  },
  {
    "adventurer": "Ouyang Varen",
    "rarity": "SR",
    "class_role": "Assault",
    "weapon": "Lance",
    "element": "Thunder"
  },
  {
    "adventurer": "Luxheart",
    "rarity": "SR",
    "class_role": "Disruptor",
    "weapon": "Heavy Bowgun",
    "element": "Thunder"
  },
  {
    "adventurer": "Madelyn",
    "rarity": "SR",
    "class_role": "Support",
    "weapon": "Bow",
    "element": "Water"
  }
],
buddy=[
  {
    "adventurer": "Midori",
    "role": "Assault",
    "element": "Fire",
    "best_buddy": {
      "name": "Kojiro",
      "rarity": "SSR"
    },
    "top_backups": [
      {
        "name": "Banako",
        "rarity": "SR"
      }
    ]
  },
  {
    "adventurer": "Yumia",
    "role": "Assault",
    "element": "Dragon",
    "best_buddy": {
      "name": "Thornwind",
      "rarity": "SSR"
    },
    "top_backups": [
      {
        "name": "Daisho",
        "rarity": "SSR"
      },
      {
        "name": "Icarus",
        "rarity": "SR"
      }
    ]
  },
  {
    "adventurer": "Pyro",
    "role": "Assault",
    "element": "Dragon",
    "best_buddy": {
      "name": "Daisho",
      "rarity": "SSR"
    },
    "top_backups": [
      {
        "name": "Banako",
        "rarity": "SR"
      },
      {
        "name": "Icarus",
        "rarity": "SR"
      }
    ]
  },
  {
    "adventurer": "Luka",
    "role": "Assault",
    "element": "Thunder",
    "best_buddy": {
      "name": "Pipa",
      "rarity": "SSR"
    },
    "top_backups": [
      {
        "name": "Banako",
        "rarity": "SR"
      },
      {
        "name": "Tidal Claw",
        "rarity": "SR"
      }
    ]
  },
  {
    "adventurer": "Rhodes",
    "role": "Assault",
    "element": "Ice",
    "best_buddy": {
      "name": "Ro",
      "rarity": "SSR"
    },
    "top_backups": [
      {
        "name": "Banako",
        "rarity": "SR"
      }
    ]
  },
  {
    "adventurer": "Vitrana",
    "role": "Assault",
    "element": "Ice",
    "best_buddy": {
      "name": "Ro",
      "rarity": "SSR"
    },
    "top_backups": [
      {
        "name": "Banako",
        "rarity": "SR"
      }
    ]
  },
  {
    "adventurer": "Ouyang Varen",
    "role": "Assault",
    "element": null,
    "best_buddy": {
      "name": "Fortie",
      "rarity": "SR"
    },
    "top_backups": [
      {
        "name": "Icarus",
        "rarity": "SR"
      },
      {
        "name": "Tidal Claw",
        "rarity": "SR"
      }
    ]
  },
  {
    "adventurer": "Freya",
    "role": "Disruptor",
    "element": "Fire",
    "best_buddy": {
      "name": "Aryo",
      "rarity": "SSR"
    },
    "top_backups": [
      {
        "name": "Nako",
        "rarity": "SR"
      },
      {
        "name": "Barim",
        "rarity": "SR"
      }
    ]
  },
  {
    "adventurer": "Keres",
    "role": "Disruptor",
    "element": "Dragon",
    "best_buddy": {
      "name": "Devu",
      "rarity": "SSR"
    },
    "top_backups": [
      {
        "name": "Nako",
        "rarity": "SR"
      },
      {
        "name": "Barim",
        "rarity": "SR"
      }
    ]
  },
  {
    "adventurer": "Pepper",
    "role": "Disruptor",
    "element": "Water",
    "best_buddy": {
      "name": "Hoppy",
      "rarity": "SSR"
    },
    "top_backups": [
      {
        "name": "Nako",
        "rarity": "SR"
      },
      {
        "name": "Barim",
        "rarity": "SR"
      }
    ]
  },
  {
    "adventurer": "Raya",
    "role": "Disruptor",
    "element": null,
    "best_buddy": {
      "name": "Barim",
      "rarity": "SR"
    },
    "top_backups": [
      {
        "name": "Nako",
        "rarity": "SR"
      },
      {
        "name": "Falee Hendsom",
        "rarity": "SR"
      }
    ]
  },
  {
    "adventurer": "Luxheart",
    "role": "Disruptor",
    "element": null,
    "best_buddy": {
      "name": "Barim",
      "rarity": "SR"
    },
    "top_backups": [
      {
        "name": "Nako",
        "rarity": "SR"
      },
      {
        "name": "Falee Hendsom",
        "rarity": "SR"
      }
    ]
  },
  {
    "adventurer": "Arkaya",
    "role": "Support",
    "element": "Dragon",
    "best_buddy": {
      "name": "Nailu",
      "rarity": "SSR"
    },
    "top_backups": [
      {
        "name": "Ravinge",
        "rarity": "SR"
      },
      {
        "name": "Blademaster",
        "rarity": "SR"
      }
    ]
  },
  {
    "adventurer": "Stylia",
    "role": "Support",
    "element": "Ice",
    "best_buddy": {
      "name": "Elwin",
      "rarity": "SSR"
    },
    "top_backups": [
      {
        "name": "Ravinge",
        "rarity": "SR"
      },
      {
        "name": "Blademaster",
        "rarity": "SR"
      }
    ]
  },
  {
    "adventurer": "Haze",
    "role": "Support",
    "element": "Thunder",
    "best_buddy": {
      "name": "Pheasant",
      "rarity": "SSR"
    },
    "top_backups": [
      {
        "name": "Ravinge",
        "rarity": "SR"
      },
      {
        "name": "Blademaster",
        "rarity": "SR"
      }
    ]
  },
  {
    "adventurer": "Madelyn",
    "role": "Support",
    "element": null,
    "best_buddy": {
      "name": "Ravinge",
      "rarity": "SR"
    },
    "top_backups": [
      {
        "name": "Blademaster",
        "rarity": "SR"
      },
      {
        "name": "Ario",
        "rarity": "SR"
      }
    ]
  },
  {
    "adventurer": "Ryunosuke",
    "role": "Support",
    "element": "Fire",
    "best_buddy": {
      "name": "Ario",
      "rarity": "SR"
    },
    "top_backups": [
      {
        "name": "Ravinge",
        "rarity": "SR"
      }
    ]
  }
],
ailments=[
    {
      "name": "Poison",
      "type": "Abnormal Ailment",
      "large_monsters": [
        "Pukei-Pukei",
        "Radiant Pukei-Pukei",
        "Rathian",
        "Radiant Rathian",
        "Pink Rathian",
        "Radiant Pink Rathian",
        "Rathalos",
        "Radiant Rathalos",
        "Azure Rathalos"
      ],
      "small_monsters": [
        "Vespoid",
        "Radiant Vespoid"
      ],
      "effect_on_hunter": "Steady HP drain over time",
      "counters": [
        "Antidote",
        "Poison Resistance"
      ]
    },
    {
      "name": "Paralysis",
      "type": "Abnormal Ailment",
      "large_monsters": [
        "Great Girros",
        "Radiant Great Girros"
      ],
      "small_monsters": [
        "Girros",
        "Radiant Girros",
        "Vespoid",
        "Radiant Vespoid"
      ],
      "effect_on_hunter": "Immobilizes hunter in place",
      "counters": [
        "Paralysis Resistance",
        "Get knocked away by ally/monster"
      ]
    },
    {
      "name": "Sleep",
      "type": "Abnormal Ailment",
      "large_monsters": [
        "Radobaan",
        "Radiant Radobaan",
        "Uragaan"
      ],
      "small_monsters": [],
      "effect_on_hunter": "Puts hunter to sleep (vulnerable to hits)",
      "counters": [
        "Energy Drink (while swaying)",
        "Sleep Resistance"
      ]
    },
    {
      "name": "Bleeding",
      "type": "Abnormal Ailment",
      "large_monsters": [
        "Odogaron",
        "Radiant Odogaron"
      ],
      "small_monsters": [],
      "effect_on_hunter": "HP drains when moving, dodging, or attacking",
      "counters": [
        "Aeso Jerky",
        "Crouch still briefly"
      ]
    },
    {
      "name": "Stun / Flash Daze",
      "type": "Abnormal Ailment",
      "large_monsters": [
        "Tzitzi-Ya-Ku",
        "Radiant Tzitzi-Ya-Ku",
        "Any monster (after repeated hits)"
      ],
      "small_monsters": [],
      "effect_on_hunter": "Locks movement and actions",
      "counters": [
        "Stun Resistance",
        "Mash Basic Attack"
      ]
    },
    {
      "name": "Fireblight",
      "type": "Elemental Blight",
      "large_monsters": [
        "Anjanath",
        "Radiant Anjanath",
        "Rathian",
        "Radiant Rathian",
        "Pink Rathian",
        "Radiant Pink Rathian",
        "Rathalos",
        "Radiant Rathalos",
        "Azure Rathalos",
        "Radiant Tzitzi-Ya-Ku",
        "Lavasioth",
        "Uragaan"
      ],
      "small_monsters": [],
      "effect_on_hunter": "Burns HP over time",
      "counters": [
        "Nulberry",
        "Dodge-roll repeatedly (1 roll in water)"
      ]
    },
    {
      "name": "Waterblight",
      "type": "Elemental Blight",
      "large_monsters": [
        "Jyuratodus",
        "Radiant Jyuratodus",
        "Barroth",
        "Radiant Barroth"
      ],
      "small_monsters": [],
      "effect_on_hunter": "Slows stamina recovery",
      "counters": [
        "Nulberry",
        "Dodge-roll repeatedly"
      ]
    },
    {
      "name": "Thunderblight",
      "type": "Elemental Blight",
      "large_monsters": [
        "Tobi-Kadachi",
        "Radiant Tobi-Kadachi",
        "Zinogre"
      ],
      "small_monsters": [],
      "effect_on_hunter": "Greatly increases stun susceptibility",
      "counters": [
        "Nulberry",
        "Dodge-roll repeatedly"
      ]
    },
    {
      "name": "Iceblight",
      "type": "Elemental Blight",
      "large_monsters": [
        "Legiana",
        "Radiant Legiana",
        "Kushala Daora"
      ],
      "small_monsters": [],
      "effect_on_hunter": "Increases stamina consumption",
      "counters": [
        "Nulberry",
        "Dodge-roll repeatedly"
      ]
    },
    {
      "name": "Blast / Explosive",
      "type": "Hazard / Ailment",
      "large_monsters": [
        "Dodogama",
        "Uragaan",
        "Radiant Rathian",
        "Radiant Rathalos"
      ],
      "small_monsters": [],
      "effect_on_hunter": "Detonates for heavy burst & knockback",
      "counters": [
        "Dodge-roll to shake off",
        "Blast Resistance"
      ]
    },
    {
      "name": "Radiant Effects",
      "type": "Hazard / Special",
      "large_monsters": [
        "All Radiant Monsters",
        "Ruger Aidal"
      ],
      "small_monsters": [
        "All Radiant Small Monsters"
      ],
      "effect_on_hunter": "Radiantite crystal hazards & buildup",
      "counters": [
        "Light-Resistant Undergarment",
        "Radiant-counter skills"
      ]
    }
];
  return {
    coins,
    power_each_monster,
    power_each_star,
    power,
    chapters,
    undergarments,
    fish,
    rank,
    characters,
    buddy,
    ailments,
  };
}

`

Best Assault Buddies by Setup

• Kojiro (Fire / Rupture): Top pick for Fire Assault builds and Long Sword or Heavy Bowgun (Sticky/Slicing ammo) setups that keep Rupture uptime high, plus extra affinity/elemental value.
• Thornwind (Dragon / Charge Blade): Strong Dragon option when you're spending Charge Blade phials (also works alongside Heavy Bowgun pairings noted in community guides).
• Daisho (Dragon / Parry & Heavy Weapons): Solid choice for Dragon Great Sword or Long Sword Fated Adventurer builds that lean into parries and support effects.
• Pipa (Thunder / Piercing): Fits Thunder Fated Adventurer setups using Bow or piercing Heavy Bowgun.
• Ro (Ice / Charged Attacks): Best match when your Fated Adventurer leans into charged Great Sword or Hammer hits.


let res='',cost=500;
for(let i=1;i<15;i++){
  res+="  ['"+i+"-"+(i+1)+"',"+(cost+(100*(i-1)))+"],\n";
}console.log(res);


----------[ 261230-0221 ]----------
master angler    0.45%
radiant guarmand 1.96%
first soak       2.51%
-----------------------------------
12 days
9 adventurers
459 hunts
109 archievements
-----------------------------------
13230 main power
11775 Yumia
10221 Pepper
10022 Raya
 8140 Luxheart
-----------------------------------

`;
function expData(car=1){
  let exp=[
  /* early game */
  ['1-2',500],
  ['2-3',600],
  ['3-4',700],
  ['4-5',800],
  ['5-6',900],
  ['6-7',1000],
  ['7-8',1100],
  ['8-9',1200],
  ['9-10',1300],
  ['10-11',1400],
  ['11-12',1500],
  ['12-13',1600],
  ['13-14',1700],
  ['14-15',1800],
  ['15-16',4600], // --
  ['16-17',4600], // --
  ['18-19',4000],
  ['19-20',4000],
  ['20-21',4000],
  ['21-22',4600], // --
  ['22-23',4000],
  ['23-24',4000],
  ['24-25',4000],
  ['25-26',6000],
  ['26-27',6000],
  /* mid game */
  ['27-28',8000],
  ['28-29',8000],
  ['29-30',8000],
  ['30-31',8000],
  ['31-32',8000],
  ['32-33',8000],
  ['33-34',8000],
  ['34-35',8000],
  ['35-36',8000],
  ['36-37',8000],
  ['37-38',8000],
  ['38-39',8000],
  ['39-40',8000],
  ['40-41',8000],
  ['41-42',8000],
  /* late game */
  ['42-43',1600],
  ['43-44',4200],
  ['44-45',5900],
  ['45-46',6300],
  ['46-47',6100],
  ['47-48',6600],
  ['48-49',10900],
  ['49-50',12000],
  ['50-51',11700],
  ['51-52',12500], /* -- */
  ['52-53',13800], /* -- */
  ['53-54',15200], /* -- */
  ['54-55',16000], /* -- */
  ['55-56',17600],
  /* end game */
  ['56-57',72000],
  ['57-58',288000],
  ['58-59',1080000],
  ['59-60',2160000],
],
res=[],
c=0;
for(let val of exp){
  let k=val[0],
    v=val[1],
    n='early game';
  if(parseInt(k)>=parseInt(car)){
    c+=v;
  }
  if(v>70000){
    n='end game';
  }
  else if(parseInt(k)>41){
    n='late game';
  }
  else if(parseInt(k)>26){
    n='mid game';
  }
  let days=Math.ceil(c/4800);
  res.push([k,v,n,c,days]);
}
  return res;
}

function togo(days=1){
  
}


