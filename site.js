"use strict";
const main = document.querySelector("main");
const overlay = document.querySelector("#overlay");
const body = document.querySelector("#overlayBody");
const navToggle = document.querySelector("#navToggle");
const schools = ["Vanguard", "Arcane", "Wild", "Support"];
const tiers = ["Beginner", "Intermediate", "Advanced", "Expert"];
const rulers = {ThornQueen: "Thorn Queen", Ashwing: "Ashwing", TideRegent: "Tide Regent", Crownreach: "The Three Crowns"};
const films = {
  "sky-gardens": "From the village to the Sky Gardens", "the-last-bell": "The Last Bell", "five-towers": "Five new towers", spin: "Studio turntable",
  dragons: "The five dragons", "null-and-iris": "Null and Iris", bank: "Inside Crown Treasury",
  Dawnspire: "Dawnspire", Northstar: "Northstar", Jet: "Jet",
  Battery: "Mountain Brute and Royal Salute", Grimoire: "Hungry Grimoire",
  SpiritChorus: "Worldheart Totem", Eclipse: "Eclipse Engine",
  ...rulers
};
const motion = {BeaconMega:"Dawnspire", FarwatchMega:"Northstar", Jet:"Jet", Skywatch:"Battery",
  RoyalSalute:"Battery", MoonLantern:"Grimoire", SpiritTotemMega:"SpiritChorus", SunDialMega:"Eclipse"};
for (const t of towers) {
  if (["Clockfinch","Galewing","EmberKiln","MossHall","PearlMortar"].includes(t.id)) {
    motion[t.id+"Crown"] = t.id+"Crown";
    films[t.id+"Crown"] = t.ultimate.name;
  }
}

function icon(id) {
  return `<svg aria-hidden="true" class="icon"><use href="#${id}"/></svg>`;
}
function money(value) {
  return `<span class="gold">${icon("coin")}${value.toLocaleString("en-US")} <span class="sr">gold</span></span>`;
}
function byId(list,id) {
  return list.find(item => item.id === id);
}
function label(text) {
  return `<div class="label">${icon("spark")}${text}</div>`;
}
function link(href,text) {
  return `<a class="text-link" href="#${href}">${text} ${icon("arrow")}</a>`;
}
function play(id,text="Watch film",style="outline") {
  return `<button class="button ${style}" data-film="${id}" aria-haspopup="dialog">${icon("play")}${text}</button>`;
}
function heading(above,title,intro) {
  return `<div class="heading">${label(above)}<h1>${title}</h1><p>${intro}</p></div>`;
}
function back(href,text) {
  return `<a href="#${href}" class="back">${icon("arrow")} ${text}</a>`;
}
function crestLine() {
  return `<div class="divider" aria-hidden="true"><span>${icon("spark")}</span></div>`;
}
function portraitSource(id) {
  return `portraits/${id}.webp?v=24`;
}
function portrait(id,alt="",lazy=true) {
  const height=["HallRescue","HallArsenal","HallRoads"].includes(id)?236:384;
  return `<img class="portrait" src="${portraitSource(id)}" alt="${alt}" width="384" height="${height}" ${lazy?'loading="lazy"':''}>`;
}
const arrivals = ["Skywatch","RoyalSalute","SpiritTotem","MoonLantern","SunDial"];
function towerCard(t,featured=false) {
  const mega = featured && t.mega;
  const category = mega ? "Mega" : t.school;
  return `<a class="tower-card ${mega?"special":t.school}" href="#tower/${t.id}${mega?"/Mega":""}">
    <div class="display"><div class="arch"></div>${portrait(t.id+(mega?"Mega":""),"",!featured)}</div>
    <div class="card-info">
      <div class="type">${mega?icon("spark"):""}${category}${mega?icon("spark"):""}</div>
      <h3>${mega?t.mega.name:t.name}</h3>
      ${featured?"":`<div class="cost">${money(t.price)}<span>${t.site}</span></div>`}
    </div>
  </a>`;
}
const districts = [
  ["Village","Village","The completed village on the river, with the mill, shrine and waterfront."],
  ["FirstLight","Prestige 1","The observatory and its first terraces above the clouds at twilight."],
  ["Gardens","Prestige 200","All five Sky Gardens buildings in bloom around the observatory."]
];
function gardenView() {
  const [file,name,description]=districts[2];
  return `<div class="garden-view">
    <button class="expand" data-photo="pics/${file}.webp" aria-haspopup="dialog" aria-label="Enlarge ${name} scene" data-title="${name} · Sky Gardens">
      <img src="pics/${file}.webp" width="1960" height="1225" loading="lazy" alt="${description}">${icon("zoom")}
    </button>
    <div class="districts" role="group" aria-label="Compare village scenes">
      ${districts.map(([,name],i)=>`<button data-district="${i}" aria-pressed="${i===2}">${name}</button>`).join("")}
    </div>
  </div>`;
}
function home() {
  const featured=byId(heroes,"Vorrak");
  return `<section class="hero">
    <img class="sky" src="pics/cover.webp?v=3" fetchpriority="high" alt="A snarling Gold Dragon dives over the mill bridge, its jaws glowing with fire.">
    <div class="wrap">
      <div class="hero-copy">
        <h1><img src="pics/title.webp" width="1632" height="653" alt="Village Defender" fetchpriority="high"></h1>
        <p>Hold the bridge. Face five dragons.<br>Raise a village above the clouds.</p>
        <div class="actions"><a class="button primary" href="play/">Play in Browser ${icon("arrow")}</a>${play("the-last-bell","Watch trailer")}</div>
        <a class="beta-news" href="#guide/updates">${icon("spark")} What’s new in build 26 ${icon("arrow")}</a>
      </div>
    </div>
  </section>
  ${crestLine()}
  <section class="wrap next-build" aria-labelledby="previewTitle">
    <div class="section-title">
      <div>${label("Build 26 · TestFlight")}<h2 id="previewTitle">Village League</h2></div>
      ${link("guide/league","How to join the League")}
    </div>
    <p class="league-intro">Three weekly challenges on iPhone and iPad. Open League in the Village Hall to browse standings or join this week’s competition.</p>
    ${leagueBoards()}
    <div class="preview-row">
      <div>${dailyCard()}${link("guide/daily","How the Daily Bell works")}</div>
      ${previewLinks()}
    </div>
  </section>
  <section class="garden" aria-labelledby="gardenTitle">
    <div class="wrap">
      ${gardenView()}
      <div class="garden-copy">
        ${label("Village prestige · iPhone & iPad")}
        <h2 id="gardenTitle">The Sky Gardens</h2>
        <p>Grow an orchard above the clouds, light the Sun Forge and watch the cliffs change with every upgrade.</p>
        <p>Reach village level 400 and fill all 40 ranks to unlock 200 prestige levels. Everything you’ve built stays yours.</p>
        <div class="actions">${link("guide/prestige","Explore all five buildings")}${play("sky-gardens","Watch the climb","plain")}</div>
      </div>
      <nav class="battle-guides" aria-label="New iOS controls in the Field Guide">
        ${[
          ["scouting","GaleMoth","Wave preview"],["timing","HallArsenal","Placement"],["practice","PracticeTarget","Practice"],
          ["stats","HallMedal","Battle stats"],["saves","HallRoads","Map filters"],["settings","HallGear","Settings"]
        ].map(([id,art,title])=>`<a href="#guide/${id}">${portrait(art)}${title}</a>`).join("")}
      </nav>
    </div>
  </section>
  <a class="wrap bell-invite" href="#rescue">
    ${portrait("HallRescue")}
    <div>${label("Five playable trials")}<h2>The Rescue Bell</h2>
      <p>Take over a losing wave. Change one tower’s target to save the gate.</p></div>
    <span class="button primary">Play the trials ${icon("arrow")}</span>
  </a>
  <a class="wrap meet" href="#bestiary/CinderHare">
    ${portrait("CinderHare")}
    <div>${label("3D Bestiary")}<h2>Meet the creatures of Millbrook</h2>
      <p>Catch a hare mid-leap, turn a dragon in your hands and find the towers that can stop them.</p></div>
    ${portrait("GaleMoth")}${portrait("ThornQueen")}${icon("arrow")}
  </a>
  <section class="champions" aria-label="Champions of Millbrook">
    <div class="wrap">
      <div id="champion" aria-live="polite">${showHero(featured)}</div>
      <div class="champion-select" role="group" aria-label="Choose a hero to study">
        ${heroes.map(h=>`<button data-champion="${h.id}" aria-pressed="${h===featured}" aria-label="${h.name}" title="${h.name}">${portrait(h.id)}</button>`).join("")}
      </div>
    </div>
  </section>
  <section class="atlas-feature" aria-label="Featured maps" id="feature">${feature(0)}</section>
  <section class="wrap arrivals">
    <div class="section-title">
      <div>${label("Tower spotlight")}<h2>Defenders of the realm</h2></div>
      ${link("towers",`All ${towers.length} towers`)}
    </div>
    <div class="lineup">${arrivals.map(id=>towerCard(byId(towers,id),true)).join("")}</div>
    <div class="spot-links">${play("Battery","Brute & Salute","plain")}<span></span>${link("guide/synergy","Find tower partners")}</div>
  </section>
  <section class="flight">
    <div class="wrap">
      <div class="flight-copy">
        ${label("Endless mode on iOS")}
        <h2>The five dragons</h2>
        <p>At wave 100, the Black Dragon flies alone. Every hundred waves, a different color takes the road. The Gold Dragon comes last.</p>
        <div class="actions">${play("dragons","Watch all five")}${link("bestiary/Dragon","Bestiary")}</div>
      </div>
      <div class="flight-art">${creatures.filter(c=>c.type==="Dragon").map(c=>`
        <a href="#bestiary/${c.id}" aria-label="Study ${c.name} in 3D">
          ${portrait(c.id)}<strong>${c.name.split(" ")[0]}</strong><span>Wave ${c.wave}</span>
        </a>`).join("")}</div>
    </div>
  </section>
  <nav class="wrap paths" aria-label="Explore the game">
    ${[
      ["guide","BellTower","Field guide","Learn your opening, plan upgrades and forge your first Mega."],
      ["heroes","Stewcules","Heroes","Compare all seven heroes, their abilities and how to unlock them."],
      ["library","IrisCrown","The library","Watch the films and take the illustrated guides with you."]
    ].map(([href,id,title,desc])=>`<a href="#${href}" class="path">${portrait(id)}<div><h3>${title} ${icon("arrow")}</h3><p>${desc}</p></div></a>`).join("")}
  </nav>`;
}
function showHero(h) {
  return `<button class="champion-art" data-photo="pics/heroes/${h.id}.webp" aria-label="Enlarge ${h.name}" aria-haspopup="dialog">
    <img src="pics/heroes/${h.id}.webp" alt="${h.name}" loading="lazy" width="1024" height="1024">
  </button>
  <div class="champion-story">
    ${label("Champions of Millbrook")}
    <h2>${h.name}</h2>
    <div class="specialty">${h.role} <span>·</span> ${money(h.price)} to deploy</div>
    <p><strong>${h.powers[2][1]}.</strong> ${h.powers[2][2]}</p>
    <div class="actions">${link("heroes/"+h.id,"Hero profile")}<a href="books/Village-Defender-Champions.pdf" class="text-link">${icon("book")} Unlock guide (PDF)</a></div>
  </div>`;
}
const landmarks = ["Orchard","Glowcap","Corsair","Starfall","GlassCaldera"];
function feature(index) {
  const m=byId(maps,landmarks[index]);
  const hollow=m.id==="Orchard";
  return `<img class="scene" width="${hollow?1881:1440}" height="${hollow?836:810}" src="${hollow?"pics/millbrook.webp":"atlas/"+m.id+".webp?v=26"}" alt="${hollow?"Sunrise over the watermill and bell tower of Millbrook Hollow":m.name+" from above"}" loading="lazy">
    <div class="wrap">
      <div class="feature-copy">${label("Map atlas · 35 battlefields")}
        <h2>${m.name}</h2>
        <p>${hollow?"The Thorn Queen is coming for the bridge. Start with 520 gold and all 28 towers unlocked. Can you hold out for 50 waves?":m.tip}</p>
        <div class="actions">${hollow?`<a class="button primary" href="play/">${icon("play")}Play in Browser</a>${link("map/Orchard","Study the map")}`:`<a class="button primary" href="#map/${m.id}">${icon("map")}Explore map</a>${link("maps","All maps")}`}</div>
      </div>
      <div class="scenes">${landmarks.map((id,i)=>`<button data-scene="${i}" aria-label="Show ${byId(maps,id).name}" aria-pressed="${index===i}"><img alt="" loading="lazy" src="atlas/${id}-mini.webp?v=26"></button>`).join("")}</div>
    </div>`;
}
function mapCard(m) {
  return `<a class="map-card" href="#map/${m.id}">
    <img class="map-img" loading="lazy" width="800" height="432" src="atlas/${m.id}-mini.webp?v=26" alt="">
    <div>${label(m.tier+" · "+m.roads)}<h3>${m.name}${icon("arrow")}</h3></div></a>`;
}
function collection(type) {
  const tower=type==="towers";
  const title=tower?heading(`${towers.length} families · ${towers.length*3} paths`,"Towers","Choose a tower to see its levels, compare the three paths and discover what they become when merged."):
    heading("34 campaigns · 1 quick play","Map atlas","Choose a battlefield to study its roads, get a placement tip and see who guards the final wave.");
  const tabs=tower?[...schools,"Megas"]:tiers;
  return `<section class="wrap content">${title}
    <div class="filter-bar">
      <div class="chips" aria-label="Filter ${type}" role="group">${["All",...tabs].map(s=>`<button data-group="${s}" aria-pressed="${s==="All"}">${s}</button>`).join("")}</div>
      <label class="input">${icon("find")}<input type="search" id="filter" placeholder="Search ${type}" aria-label="Search ${type}" autocomplete="off"></label>
    </div>
    <div class="listing ${type}" id="results"></div>
    <div class="sr" aria-live="polite" id="count"></div>
    </section>`;
}
function filterResults() {
  const query = document.querySelector("#filter").value.trim().toLowerCase();
  const group = document.querySelector('[data-group][aria-pressed="true"]').dataset.group;
  const tower = document.querySelector("#results").classList.contains("towers");
  const list = (tower?towers:maps).filter(t=>{
    const pass = group==="All" || (tower ? (group==="Megas"?t.mega:t.school===group) : t.tier===group);
    return pass && searchable(t).includes(query);
  });
  const showMega = group==="Megas";
  document.querySelector("#results").innerHTML = list.map(t=>tower?
    showMega?`<a class="tower-card special" href="#tower/${t.id}/Mega"><div class="display"><div class="arch"></div>${portrait(t.id+"Mega")}</div><div class="card-info"><div class="type">${t.name}</div><h3>${t.mega.name}</h3></div></a>`:towerCard(t):mapCard(t)).join("") ||
    `<p class="empty">No matches. Try another name or <button data-clear>clear both filters</button>.</p>`;
  document.querySelector("#count").textContent=list.length+" results";
}
function searchable(item) {
  return [item.name,item.school,item.tier,item.site,item.attack,item.roads,rulers[item.boss],item.mega?.name,item.mega?.ability,item.ultimate?.name,item.ultimate?.ability,...(item.paths||[]).map(p=>p.name+" "+p.ability)].join(" ").toLowerCase();
}

function towerForm(t,choice) {
  const stem = t.id;
  const combined = 3*(t.price+t.second)+1500+t.paths.flatMap(p=>p.prices).reduce((x,y)=>x+y,0);
  const form = {title:t.name,step:"Level 1",fee:t.price,total:t.price,text:t.attack,code:"",cost:"Build"};
  if (choice==="2") {
    Object.assign(form,{step:"Level 2",fee:t.second,total:t.price+t.second,code:"2",cost:"Upgrade",
      text:(stem==="CrownTreasury"?"Income rises to 45 gold per full wave. ":t.attack+" ")+"At level 3, choose one of the three paths below."});
  } else if (/^[ABC][345]$/.test(choice)) {
    const p=t.paths["ABC".indexOf(choice[0])], level=Number(choice[1]);
    Object.assign(form,{step:"Level "+level,code:choice,title:p.name,fee:p.prices[level-3],cost:"Upgrade",
      total:t.price+t.second+p.prices.slice(0,level-2).reduce((x,y)=>x+y,0),
      text:level===3?p.three:level===4?p.four:p.action,ability:level===5?p.ability:"",rule:level===5?p.rule:""});
  } else if (choice==="Crown" || (choice==="Mega" && t.mega)) {
    const mega=choice==="Mega", p=mega?t.mega:t.ultimate;
    Object.assign(form,{step:mega?"Mega":"Merge",code:choice,title:p.name,fee:mega?10000:1500,cost:mega?"Forge fee":"Merge fee",
      total:mega?combined*3+10000:combined,text:p.action,ability:p.ability,rule:p.rule,
      requires:mega?`Forge three ${t.ultimate.name} towers into one Mega. Each requires a separate merge.`:`Merge three level 5 ${t.name} towers, one from each path. The longest remaining cooldown carries over.`});
  }
  return form;
}
function towerPage(t,choice) {
  const f=towerForm(t,choice);
  const model=t.id+f.code, turn=!f.code || f.code.endsWith("5") || ["Crown","Mega"].includes(f.code);
  function rank(code,title) {
    return `<a href="#tower/${t.id}${code?"/"+code:""}" data-level="${code}" aria-label="${code.length===2?t.paths['ABC'.indexOf(code[0])].name+' · ':''}${title}" ${code===f.code?'aria-current="true"':""}>
      ${portrait(t.id+code)}<span>${title}</span></a>`;
  }
  return `<article class="wrap content detail">
    ${back("towers","All towers")}
    <div class="tower-detail">
      <div class="model">
        <button class="expand" data-photo="stages/${model}.webp?v=24" aria-label="Enlarge ${f.title}"><img src="stages/${model}.webp?v=24" width="512" height="512" alt="${f.title} · ${f.step}, in game">${icon("zoom")}</button>
        ${turn?`<button class="flip" data-rotate="${model}">${icon("turn")}<span>Back view</span></button>`:""}
      </div>
      <div class="reading">
        ${label(t.school+" · "+(f.code?t.name+" · ":"")+f.step)}
        <h1>${f.title}</h1>
        <p class="meta">${t.site} <span>·</span> ${t.unlock?"Campaign unlock":"Available from the start"}</p>
        ${f.ability?`<h3>${f.ability}</h3>`:""}<p>${f.text}</p>
        ${f.rule?`<p class="auto"><b>Auto</b> ${f.rule}</p>`:""}
        ${f.requires?`<p>${f.requires}</p>`:""}
        <div class="prices"><div>${f.cost} ${money(f.fee)}</div>${f.fee!==f.total?`<div>Total investment ${money(f.total)}</div>`:""}</div>
        <small>Battle gold before village discounts.</small>
        ${motion[model]?play(motion[model],"Watch in motion","plain"):t.id==="CrownTreasury"?play(f.code==="Mega"?"five-towers":"bank","Watch the bank","plain"):""}
      </div>
    </div>
    <section class="upgrade">
      <div class="section-title"><h2>Explore upgrades</h2>${link("guide/merges","How to merge")}</div>
      <div class="rank-select">
        <div class="common">${rank("","Level 1")}${rank("2","Level 2")}${rank("Crown","Merge")}${t.mega?rank("Mega","Mega"):""}</div>
        <div class="branches">${t.paths.map((p,i)=>`<div><h3>${p.name}</h3>${[3,4,5].map(l=>rank("ABC"[i]+l,"Level "+l)).join("")}<p>${p.ability}</p></div>`).join("")}</div>
      </div>
    </section>
    ${pagination(towers,t,"tower")}
  </article>`;
}
function pagination(list,item,prefix) {
  const i=list.indexOf(item),a=list[(i+list.length-1)%list.length],b=list[(i+1)%list.length];
  return `<div class="pagination">${back(prefix+"/"+a.id,a.name)}${link(prefix+"/"+b.id,b.name)}</div>`;
}
function mapPage(m,choice) {
  const views={"":"Overview","Close":"Close-up","Portrait":"Portrait"};
  const view=Object.hasOwn(views,choice)?choice:"";
  const asset="atlas/"+m.id+(view?"-"+view:"")+".webp?v=26";
  const [width,height]=view==="Portrait"?[684,1216]:view==="Close"?[1152,648]:[1440,810];
  return `<article class="wrap content detail map-detail">
    ${back("maps","Map atlas")}
    <div class="section-title">
      <div>${label(m.tier+" · "+m.roads)}<h1>${m.name}</h1></div>
      <div class="chips">${Object.entries(views).map(([v,name])=>`<a href="#map/${m.id}${v?"/"+v:""}" ${view===v?'aria-current="true"':""}>${name}</a>`).join("")}</div>
    </div>
    <button class="expand panorama" data-photo="${asset}" aria-label="Enlarge ${m.name}"><img src="${asset}" width="${width}" height="${height}" alt="${m.name} · ${views[view]}">${icon("zoom")}</button>
    <div class="field-notes">
      <div>${label("Placement tip")}<p>${m.tip}</p>
        ${m.id==="Orchard"?`<a class="button primary" href="play/">${icon("play")}Play Millbrook Hollow</a>`:""}</div>
      <div>${label(m.boss?"Regional finale":"Quick play · Normal")}<h3>${rulers[m.boss]||"Ward Snail & Slate Tortoise"}</h3>
      ${m.boss?play(m.boss,"Watch introduction","plain"):link("guide","Try the opening")}</div>
    </div>
    ${link("guide/relay","How to earn this map’s Gilded Crest")}
    ${pagination(maps,m,"map")}
  </article>`;
}
let viewer;
function study(c) {
  const i=creatures.indexOf(c);
  const next=dir=>creatures[(i+dir+creatures.length)%creatures.length];
  const egg=c.id==="CinderEgg";
  const kind=c.wave?"Wave "+c.wave:c.type==="Enemy"?"On the road":c.type==="Boss"?"Regional boss":c.type;
  const counter=key=>{
    const [id,path]=key.split("/");
    const t=byId(towers,id);
    return `<a href="#tower/${key}">${portrait(id+(path||""))}<span>${path?towerForm(t,path).title:t.name}</span></a>`;
  };
  const notes=document.querySelector("#creature-notes");
  notes.innerHTML=`
    ${label(kind+" · "+c.trait)}
    <h2>${c.name}</h2>
    <div class="facts">${egg?"<span>6.5 seconds to hatch</span>":`
      <span>${c.hp.toLocaleString("en-US")} base HP</span>${money(c.gold)}
      <span>${c.type==="Enemy"?"−"+c.loss+" gate HP":"Lethal breach"}</span>`}</div>
    <p>${c.tip}</p>
    <h3>Defend with</h3><div class="counters">${c.counters.map(counter).join("")}</div>
    <div class="actions">
      ${c.type==="Boss"?play(c.id,"Watch entrance","plain"):c.wave?play("dragons","Watch all five","plain"):""}
      ${egg?link("bestiary/Ashwing","See Ashwing"):c.id==="Ashwing"?link("bestiary/CinderEgg","See the egg"):""}
    </div>`;
  for(const a of document.querySelectorAll("[data-skip]")){
    const other=next(Number(a.dataset.skip));
    a.href="#bestiary/"+other.id;
    a.setAttribute("aria-label",(a.dataset.skip<0?"Previous":"Next")+" model, "+other.name);
  }
  document.querySelector("#position").textContent=String(i+1).padStart(2,"0")+" / "+creatures.length;
  const strip=document.querySelector(".specimens");
  for(const a of strip.children){
    if(a.hash==="#bestiary/"+c.id){
      a.setAttribute("aria-current","true");
    }else a.removeAttribute("aria-current");
  }
  for(const a of document.querySelectorAll(".bestiary .chips a")){
    if(a.hash==="#bestiary/"+c.type)a.setAttribute("aria-current","true");
    else a.removeAttribute("aria-current");
  }
  document.title=c.name+" · Bestiary · Village Defender";
  viewer.show(c);
}
function bestiary() {
  const categories = [["Enemy","On the road"],["Boss","Regional bosses"],["Dragon","The five dragons"]];
  return `<section class="wrap content bestiary">
    <div class="section-title"><h1>Bestiary</h1>
      <div class="chips">${categories.map(([tag,name])=>`<a href="#bestiary/${tag}">${name}</a>`).join("")}</div>
    </div>
    <section class="exhibit" aria-label="Animated models">
      <div class="turntable">
        <div class="studio-view">
          <div class="plinth" aria-hidden="true"></div>
          <img alt="">
          <canvas width="720" height="484" tabindex="-1" aria-hidden="true"></canvas>
          <span role="status"></span>
          <div class="turn"><button aria-label="Rotate left" data-turn="-1">${icon("turn")}</button>
            <button aria-label="Rotate right" data-turn="1">${icon("turn")}</button></div>
        </div>
        <div class="motion" hidden><button data-play>Pause</button>
          <input type="range" min="0" max="119" value="0" aria-label="Animation frame">
        </div>
      </div>
      <div id="creature-notes" aria-live="polite" aria-atomic="true"></div>
      <nav class="step-model" aria-label="Browse models"><a data-skip="-1">${icon("arrow")}</a>
        <span id="position"></span><a data-skip="1">${icon("arrow")}</a></nav>
    </section>
    <nav class="specimens" aria-label="Choose a creature">${creatures.map(c=>`
      <a href="#bestiary/${c.id}" aria-label="${c.name}" title="${c.name}">${portrait(c.id)}</a>`).join("")}</nav>
    ${categories.map(([tag,name])=>`<section class="foe-group" id="entry-${tag}">
      <div class="section-title"><h2>${name}</h2>${tag==="Dragon"?play("dragons","Watch all five","plain"):tag==="Boss"?play("Crownreach","Three Crowns","plain"):""}</div>
      ${tag==="Dragon"?`<p class="hunt">Defeat five of each color to recruit <a href="#heroes/Vorrak">Vorrak</a> in the expanded roster. Select a portrait to study it in 3D.</p>`:""}
      <div class="foes">${creatures.filter(c=>c.type===tag).map(c=>`<article class="foe" id="entry-${c.id}">
        <a class="${tag==="Dragon"?"expand dragon-art":"foe-art"}" href="#bestiary/${c.id}" aria-label="Study ${c.name} in 3D">${portrait(c.id)}${icon("turn")}</a>
        <div>${c.wave?label("Wave "+c.wave+" · "+c.hp.toLocaleString("en-US")+" base HP"):""}
        <h3><a href="#bestiary/${c.id}">${c.name}</a></h3><p>${c.tip}</p>
        <div class="meta">${money(c.gold)} ${c.type==="Enemy"?`<span>−${c.loss} HP at the gate</span>`:c.type==="Boss"?play(c.id,"Introduction","plain"):`<span>${c.wave/100} armor ${c.wave===100?"layer":"layers"}</span>`}</div></div>
      </article>`).join("")}</div>
    </section>`).join("")}
  </section>`;
}

function modal(title,html,mode) {
  document.querySelector("#overlayTitle").textContent=title;
  overlay.className=mode;
  body.innerHTML=html;
  if(!overlay.open)overlay.showModal();
}
function showFilm(id) {
  const source="films/"+id+".mp4"+(id==="Grimoire"?"?v=32":Object.hasOwn(rulers,id)?"?v=21":"");
  modal(films[id],`<video controls playsinline autoplay preload="metadata" src="${source}" aria-label="${films[id]}">
    ${id==="the-last-bell"?'<track kind="captions" label="English" srclang="en" src="films/the-last-bell.vtt">':""}</video>
    <div class="video-links">${id==="five-towers"?["Dragonvault","Clockfinch","Lilywell","Quillworks","Galewing"].map((t,i)=>`<button data-start="${i*8}">${t}</button>`).join(""):""}
    <a href="${source}">Open MP4 ${icon("launch")}</a></div>`,"cinema");
  body.querySelector("video").play().catch(()=>{});
}
function search() {
  toggleMenu(false);
  const index=[
    ...Object.entries(chapters).map(([k,title])=>[title,"Field guide","guide/"+k,null,guideKeywords[k]]),
    ...skyBuildings.map(([id,name,bonus])=>[name,"Sky Gardens","guide/prestige",id,bonus]),
    ...heroes.map(h=>[h.name,"Hero","heroes/"+h.id,h.id,[h.role,h.unlock??"Starter",...h.powers.flat(),h.id==="Stewcules"?"Storm Guardian":""].join(" ")]),
    ...towers.flatMap(t=>[
      [t.name,t.school,"tower/"+t.id,t.id,t.attack+" "+t.site],
      ...t.paths.map((p,i)=>[p.name,t.name,"tower/"+t.id+"/"+"ABC"[i]+"5",t.id+"ABC"[i]+"5",p.ability]),
      [t.ultimate.name,t.name+" · Merge","tower/"+t.id+"/Crown",t.id+"Crown",t.ultimate.ability],
      ...(t.mega?[[t.mega.name,t.name+" · Mega","tower/"+t.id+"/Mega",t.id+"Mega",t.mega.ability]]:[])
    ]),
    ...maps.map(m=>[m.name,"Map · "+m.tier,"map/"+m.id,null,m.roads]),
    ...creatures.map(c=>[c.name,c.type,"bestiary/"+c.id,c.id,c.wave?"Wave "+c.wave:""]),
    ["The Rescue Bell","Five trials","rescue","BellTowerCrown","rescue tactics puzzle challenges"],
    ...bellCases.map(c=>[c.title,"Rescue Bell","rescue/"+c.id,"BellTowerCrown",c.brief]),
    ["Films and books","Library","library",null,"trailer PDFs designs five towers"]
  ];
  modal("Search the field guide",`<label class="input">${icon("find")}<input id="search" type="search" placeholder="Tower, map, enemy or topic…" aria-label="Search the guide" autocomplete="off"></label><div id="matches"></div>`,"search");
  const input=body.querySelector("input");
  function update(){
    const query=input.value.trim().toLowerCase();
    const found=query?index.filter(row=>[row[0],row[1],row[4]].join(" ").toLowerCase().includes(query))
      .sort((a,b)=>Number(b[0].toLowerCase().startsWith(query))-Number(a[0].toLowerCase().startsWith(query))):index.slice(0,9);
    body.querySelector("#matches").innerHTML=found.map(([name,tag,href,id])=>`<a href="#${href}">${id?portrait(id):icon(href.startsWith("map/")?"map":"book")}<span>${name}<small>${tag}</small></span>${icon("arrow")}</a>`).join("") || '<p>No matches. Try “Bell” or “Dragon”.</p>';
  }
  input.oninput=update;
  input.onkeydown=e=>{if(e.key==="Enter")body.querySelector("#matches a")?.click()};
  update();
  input.focus();
}
function toggleMenu(open) {
  document.querySelector(".mast").classList.toggle("open",open);
  navToggle.setAttribute("aria-expanded",open);
  navToggle.innerHTML=icon(open?"close":"menu");
}
function render() {
  const [page,id,view]=location.hash.slice(1).split("/");
  const creature=page==="bestiary" && byId(creatures,id);
  const group=page==="bestiary" && creatures.find(c=>c.type===id);
  if(viewer && page==="bestiary"){
    overlay.close();
    toggleMenu(false);
    const anchor=document.getElementById("entry-"+id);
    if(group && anchor){study(group);anchor.scrollIntoView();return}
    study(creature||byId(creatures,"CinderHare"));
    const exhibit=document.querySelector(".exhibit");
    if(exhibit.getBoundingClientRect().top< -32)exhibit.scrollIntoView();
    return;
  }
  viewer?.dispose();
  viewer=null;
  const tower=byId(towers,id), map=byId(maps,id);
  const titles={guide:"Field guide",towers:"Towers",maps:"Map atlas",bestiary:"Bestiary",heroes:"Heroes",library:"Library"};
  let html, title=titles[page], headingId, active=page;
  switch(page) {
    case "towers":case "maps":html=collection(page);break;
    case "tower":
      if(tower) {
        html=towerPage(tower,view);active="towers";
        const name=towerForm(tower,view).title;
        title=name===tower.name?name:name+" · "+tower.name;
      }break;
    case "map":if(map){html=mapPage(map,view);title=map.name;active="maps"}break;
    case "guide":html=chapter(id);if(Object.hasOwn(chapters,id))title=chapters[id];break;
    case "heroes":html=heroPage();headingId=id;break;
    case "bestiary":html=bestiary();if(!creature)headingId=id;break;
    case "library":html=library();break;
    case "rescue":html='<section class="bell wrap"></section>';title="Rescue Bell";break;
  }
  document.title=html?title+" · Village Defender":"Village Defender · The Field Guide";
  main.innerHTML=html||home();
  if(page==="rescue")rescueBell(main.firstElementChild,id,view);
  if(page==="bestiary"){
    viewer=turntable(document.querySelector(".turntable"));
    study(creature||group||byId(creatures,"CinderHare"));
  }
  if(document.querySelector("#filter")){
    const input=document.querySelector("#filter");
    input.oninput=filterResults;
    if(history.state?.group) {
      input.value=history.state.query;
      document.querySelectorAll("[data-group]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.group===history.state.group));
    }
    filterResults();
  }
  document.querySelectorAll(".bar nav a").forEach(a=>{
    if(a.hash==="#"+active)a.setAttribute("aria-current","page");
    else a.removeAttribute("aria-current");
  });
  toggleMenu(false);
  overlay.close();
  main.focus({preventScroll:true});
  const anchor=headingId?document.getElementById("entry-"+headingId):null;
  if(history.state?.y && document.querySelector("#filter"))window.scrollTo(0,history.state.y);
  else if(anchor)anchor.scrollIntoView();
  else if (page==="guide"&&id&&window.innerWidth<=800) main.querySelector(".pages").scrollIntoView();
  else window.scrollTo(0,0);
}
navToggle.onclick=()=>toggleMenu(navToggle.getAttribute("aria-expanded")!=="true");
document.querySelector("#searchOpen").onclick=search;
document.querySelector("#closeDialog").onclick=()=>overlay.close();
overlay.addEventListener("close",()=>{if(!overlay.open)body.replaceChildren()});
document.addEventListener("keydown",e=>{
  if(e.key==="Escape")toggleMenu(false);
  if(e.key==="/"&&!overlay.open&&!e.target.matches("input")&&!e.ctrlKey&&!e.metaKey&&!e.altKey){
    e.preventDefault(); search();
  }
});
document.addEventListener("click",e=>{
  if(e.target===overlay)overlay.close();
  if(!e.composedPath().includes(navToggle) && !e.target.closest(".mast") && navToggle.getAttribute("aria-expanded")==="true")toggleMenu(false);
  const el=e.target.closest("a,button");
  if(!el)return;
  if(el.matches('a[href^="#"]')&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey){
    if(el.closest("#results"))history.replaceState({query:document.querySelector("#filter").value,group:document.querySelector("[data-group][aria-pressed=true]").dataset.group,y:scrollY},"");
    if(el.hash==="#main"){e.preventDefault();main.focus();return}
    if(el.hash===location.hash){e.preventDefault();render()}
    return;
  }
  if(el.matches(".chapter-toggle"))el.setAttribute("aria-expanded",String(el.getAttribute("aria-expanded")!=="true"));
  const d=el.dataset;
  if(d.skin){
    const bust=el.closest(".hero-bust");
    const image=bust.querySelector("img");
    image.src=portraitSource(d.skin);
    image.alt=d.skin==="Stewcules"?"Stewcules":"Stewcules in his blue Storm Guardian appearance";
    for(const button of bust.querySelectorAll("button"))button.setAttribute("aria-pressed",String(button===el));
  }
  if(d.film)showFilm(d.film);
  if(d.start) {
    const movie=body.querySelector("video");
    movie.currentTime=Number(d.start);
    movie.play().catch(()=>{});
  }
  if(d.photo) {
    const image=el.querySelector("img"),alt=image.alt;
    const width=image.getAttribute("width"),height=image.getAttribute("height");
    const title=d.title || el.closest("figure")?.closest("article")?.querySelector("h2")?.textContent || alt;
    modal(title,`<img src="${d.photo}" width="${width}" height="${height}" alt="${alt}"><a href="${d.photo}" target="_blank" rel="noopener">Open full size ${icon("launch")}</a>`,"viewer");
  }
  if(d.rotate){
    const btn=el.parentElement.querySelector(".expand"), img=btn.querySelector("img");
    const front=new URL(img.src).pathname.endsWith("-back.webp");
    btn.dataset.photo=img.src="stages/"+d.rotate+(front?"":"-back")+".webp?v=24";
    el.querySelector("span").textContent=front?"Back view":"Front view";
    img.alt=img.alt.split(" · ")[0]+(front?" · front view":" · back view");
  }
  if(d.champion && el.getAttribute("aria-pressed")!=="true"){
    document.querySelector("#champion").innerHTML=showHero(byId(heroes,d.champion));
    for(const button of document.querySelectorAll("[data-champion]"))button.setAttribute("aria-pressed",String(button===el));
  }
  if(d.district) {
    const panel=el.closest(".garden-view"), expand=panel.querySelector(".expand");
    const [file,name,description]=districts[d.district];
    const image=expand.querySelector("img");
    image.src=expand.dataset.photo="pics/"+file+".webp";
    image.alt=description;
    expand.setAttribute("aria-label","Enlarge "+name+" scene");
    expand.dataset.title=file==="Village"?"Village · Level 400":name+" · Sky Gardens";
    for(const b of panel.querySelectorAll("[data-district]"))b.setAttribute("aria-pressed",String(b===el));
  }
  if(d.scene) {
    document.querySelector("#feature").innerHTML=feature(Number(d.scene));
    document.querySelector(`[data-scene="${d.scene}"]`).focus({preventScroll:true});
  }
  if(d.group || el.hasAttribute("data-clear")){
    if(!d.group)document.querySelector("#filter").value="";
    document.querySelectorAll("[data-group]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.group===(d.group||"All")));
    filterResults();
  }
});
window.addEventListener("hashchange",render);
render();
