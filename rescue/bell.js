"use strict";

// Matches RescueLink.Encode. The fragment contains numbers and an outcome table.
// All displayed names, images and text come from the local field guide.
function rescuePosition(value) {
  if(!/^x[A-Za-z0-9_-]{20,114716}$/.test(value))return;
  let bytes;
  try {
    bytes=Uint8Array.from(atob(value.slice(1).replaceAll("-","+").replaceAll("_","/")),c=>c.charCodeAt(0));
  } catch {return}
  const data=new DataView(bytes.buffer);
  const count=data.getUint16(9,true), results=data.getUint16(11,true), start=13+10*count;
  if(bytes[0]!==1 || !count || count>2048 || results<5 || bytes.length!==start+8*results)return;
  const region=bytes[1], map=byId(maps,bellMaps[region]);
  const wave=data.getInt32(3,true), hp=bytes[7], mode=["Normal","Easy","Hard","Insane"][bytes[2]];
  if(!map || !mode || wave<1 || !hp || bytes[8]>7)return;
  const pieces=[];
  for(let p=13;p<start;p+=10) {
    const base=byId(towers,bellTowers[bytes[p]]), level=bytes[p+1], path=bytes[p+2], aim=bytes[p+3];
    if(!base || aim>4 || level<1 || level>7 || path>3 || (level>=3 && level<=5 && !path) || (level===7 && !base.mega))return;
    const suffix=level===7?"Mega":level===6?"Crown":level>=3?"ABC"[path-1]+level:level===2?"2":"";
    const form=towerForm(base,suffix);
    const [x,y,z]=[4,6,8].map(offset=>data.getInt16(p+offset,true)/100);
    pieces.push({base,form,aim,x,y,z,art:base.id+suffix,index:pieces.length});
  }
  const outcomes=new Map();
  for(let p=start;p<bytes.length;p+=8) {
    const code=data.getUint16(p,true)-1, health=bytes[p+2], breach=bytes[p+3], ticks=data.getUint16(p+4,true);
    if(!ticks || ticks>18000 || outcomes.has(code) || breach>bellBreeds.length || (p===start)!==(code===-1))return;
    if(code>=0) {
      const piece=pieces[Math.floor(code/5)];
      if(!piece || piece.aim===code%5)return;
      piece.active=true;
    }
    outcomes.set(code,{code,health,ticks,enemy:byId(creatures,bellBreeds[breach-1]),stops:data.getUint16(p+6,true)});
  }
  const choices=pieces.filter(t=>t.active);
  if(outcomes.size!==1+4*choices.length || outcomes.get(-1).health || ![...outcomes.values()].some(r=>r.health))return;
  return {region,map,wave,hp,mode,pieces,choices,outcomes,original:outcomes.get(-1)};
}

function rescueBell(root,id,reply) {
  const orders=["First","Strongest","Nearest","Last","Fastest"];
  const descriptions=["Furthest along the road","Most health remaining","Closest to this tower","Least progress on the road","Highest speed"];
  const cases=bellCases.map(c=>({...c,...rescuePosition(c.position)}));
  const format=ticks=>(ticks/30).toFixed(1)+" s";
  const key=c=>"vd.bell.1."+c.id;
  function status(c) {
    try {return localStorage.getItem(key(c))} catch {return null}
  }
  function solved(c) {return ["first","solved"].includes(status(c))}
  const broken=()=>{root.innerHTML=`<div class="bell-error"><h1>That link is incomplete</h1><p>Ask the sender for a fresh copy, or pick a trial from the village.</p>${link("rescue","All trials")}</div>`};
  if(!id && !reply) {
    const total=cases.filter(solved).length, clean=cases.filter(c=>status(c)==="first").length;
    root.innerHTML=`<header class="bell-head">
      ${portrait("BellTowerCrown","",false)}
      <div>${label("One move to save the gate")}<h1>The Rescue Bell</h1>
      <p>Five defenses have fallen. Change one tower’s targeting priority to save the wave. Each trial has just one winning order.</p></div>
      <div class="bell-progress"><b>${total} / 5</b> saved<span>${clean} on the first try</span></div>
    </header>
    <div class="bell-cases">
      ${cases.map((c,i)=>`<a class="bell-case" href="#rescue/${c.id}">
        <div class="bell-cover"><img src="rescue/${c.id}-cover.jpg?v=24" alt="" width="1024" height="512">
          <span>${i+1} &nbsp; / &nbsp; 5</span>
          ${status(c)?`<strong>${solved(c)?status(c)==="first"?"First try":"Saved":"In progress"}</strong>`:""}
        </div>
        <div class="bell-name"><div><small>${c.map.name} &nbsp;·&nbsp; Wave ${c.wave}</small><h2>${c.title}</h2>
          <span>${c.hp} HP &nbsp;·&nbsp; ${c.outcomes.size-1} possible orders</span></div>${icon("arrow")}</div>
        </a>`).join("")}
    </div>
    <p class="bell-note">Keep trying as often as you like. A hint or a missed order counts as practice. Progress stays in this browser when local storage is available. <a href="#guide/daily">See today’s Daily Bell in the Field Guide</a>.</p>`;
    return;
  }
  const index=cases.findIndex(c=>c.id===id);
  const curated=index>=0;
  const c=curated?cases[index]:rescuePosition(id);
  if(!c || location.hash.split("/").length>3)return broken();
  const returned=reply!==undefined;
  if(returned && (!/^(0|[1-9]\d{0,4})$/.test(reply) || !c.outcomes.get(Number(reply))?.health))return broken();
  const title=c.title||"A friend’s rescue";
  document.title=title+" · Rescue Bell · Village Defender";
  const base="https://ethical-dyl.github.io/Village-Defender/#rescue/"+id;
  const enemy=c.original.enemy;
  const brief=c.brief||`${enemy?.name||"An enemy"} broke through after ${format(c.original.ticks)}. Find one order that saves the gate.`;
  let tower=c.choices[0], aim=-1, hint=false, outcome=null, before=false, firstTry=false;
  let studied=curated && !!status(c), showingReply=false;
  function mark(win) {
    firstTry=false;
    if(!curated || solved(c))return;
    firstTry=win && !studied;
    studied=true;
    try {localStorage.setItem(key(c),win?firstTry?"first":"solved":"tried")} catch {}
  }

  root.innerHTML=`<div class="bell-top">${back("rescue","All trials")}
    <span>${curated?"Trial "+(index+1)+" of 5":"Shared position"}</span>
    <button data-bell="copy">Copy trial</button></div>
    <div class="bell-title"><h1>${title}</h1>
      <p>${c.map.name} &nbsp;·&nbsp; Wave ${c.wave} &nbsp;·&nbsp; ${c.hp} HP${curated?"":" &nbsp;·&nbsp; "+c.mode}</p></div>
    <div class="bell-game">
      <div class="bell-field">
        <div class="bell-board"></div>
        <div class="bell-bar"></div>
        <div class="bell-problem">${enemy?portrait(enemy.id,"",false):""}
          <p><strong>${curated?"The breach":"From the original wave"}</strong>${brief}</p></div>
      </div>
      <div class="bell-panel"></div>
    </div>
    <p class="bell-note">${curated?"Every order was played in the game engine. Compare the two defenses one step before the first gate falls.":"This position includes the tower layout and results supplied by the game. Only the sender’s game can replay the battle and verify a returned order."}</p>
    <div role="status" class="bell-toast" hidden></div>`;
  const board=root.querySelector(".bell-board"), bar=root.querySelector(".bell-bar"), panel=root.querySelector(".bell-panel");
  const toast=root.querySelector(".bell-toast");
  const button=(action,caption,style="")=>`<button data-bell="${action}" class="${style}">${caption}</button>`;
  const pressed=on=>`aria-pressed="${on}"`;
  const ordinal=t=>c.choices.indexOf(t)+1;
  const portraitName=t=>`${t.form.title} · ${t.form.step} · ${orders[t.aim]}`;
  const path="rescue/"+c.id;
  // Leave the model in view. Offsetting each callout in pixels keeps close
  // neighbors selectable even when the whole map is a phone-width thumbnail.
  const angles={crossing:[90,50,90],whiteout:[160,76,0],undertow:[15,162,92,28],
    hare:[154,25,155,12,92],nightwatch:[-37,94,178,180,22,155]};
  if(!curated)board.classList.add("personal");
  const art=curated?path+"-board.jpg?v=24":"atlas/"+c.map.id+"-mini.webp?v=26";
  function pin(t) {
    if(curated)return [c.pins[2*t.index]/10,c.pins[2*t.index+1]/10];
    // The guide atlas uses the same orthographic overview as the game.
    const [w,d]=bellSizes[c.region], aspect=760/410;
    const scale=w?Math.max(.39*d,.5*w/aspect):Math.max(6.67,14.12/aspect);
    const angle=(w?47:40)*Math.PI/180;
    return [50+50*t.x/(scale*aspect),50-50*((t.y-.46)*Math.cos(angle)+t.z*Math.sin(angle))/scale];
  }
  function position() {
    board.innerHTML=`<img src="${art}" alt="${c.map.name}, wave ${c.wave}">`;
    for(const t of c.pieces) {
      if(curated && !t.active)continue;
      const mark=document.createElement(t.active?"button":"img"), [x,y]=pin(t);
      mark.style.left=Math.max(4,Math.min(96,x))+"%";
      mark.style.top=Math.max(9,Math.min(91,y))+"%";
      board.append(mark);
      if(!t.active){
        mark.className="bell-fixed";
        mark.src=portraitSource(t.art);
        mark.alt=t.form.title+" · Fixed";
        continue;
      }
      mark.className="bell-pin";
      mark.dataset.tower=t.index;
      mark.textContent=ordinal(t);
      mark.title=portraitName(t);
      mark.setAttribute("aria-label","Tower "+ordinal(t)+", "+portraitName(t));
      if(curated) {
        const angle=angles[id][ordinal(t)-1]*Math.PI/180;
        mark.style.marginLeft=(24*Math.cos(angle))+"px";
        mark.style.marginTop=(24*Math.sin(angle))+"px";
        mark.style.setProperty("--tilt",(angle+Math.PI)+"rad");
      } else {
        mark.append(Object.assign(document.createElement("img"),{src:portraitSource(t.art),alt:""}));
      }
    }
  }

  function plan() {
    outcome=null;
    before=false;
    aim=-1;
    position();
    bar.innerHTML=`${curated?button("watch",icon("play")+" Watch original"):"<span>Shared layout</span>"}
      <span>${c.original.stops} stopped &nbsp;·&nbsp; ${format(c.original.ticks)}</span>`;
    panel.innerHTML=`<div class="bell-choice"><h2>Change one order</h2>${button("hint","Hint")}</div>
      <p class="bell-hint" hidden>${c.hint||"Look at who escaped. Try changing which enemies a tower covers as they approach the gate."}</p>
      <div class="bell-pieces" role="group" aria-label="Choose a tower">
        ${c.choices.map(t=>`<button data-tower="${t.index}" aria-label="${ordinal(t)}. ${portraitName(t)}">
          <small>${ordinal(t)}</small>${portrait(t.art,"",false)}<span>${orders[t.aim]}</span></button>`).join("")}
      </div>
      <div class="bell-current" aria-live="polite"></div>
      <div class="bell-aims" role="group" aria-label="Choose a new priority"></div>
      <p class="bell-advice" aria-live="polite"></p>
      ${button("test","Test order "+icon("arrow"),"button primary")}`;
    showHint();
    choose(tower);
  }
  function showHint() {
    panel.querySelector(".bell-hint").hidden=!hint;
    const b=panel.querySelector('[data-bell="hint"]');
    b.textContent=hint?"Hide hint":"Hint";
    b.setAttribute("aria-expanded",hint);
  }
  function choose(t) {
    tower=t;
    for(const b of root.querySelectorAll("[data-tower]"))b.setAttribute("aria-pressed",Number(b.dataset.tower)===t.index);
    panel.querySelector(".bell-current").innerHTML=`<strong>${ordinal(t)}. ${t.form.title}</strong>
      <span>${t.form.title===t.base.name?"":t.base.name+" · "}${t.form.step} &nbsp;·&nbsp; ${orders[t.aim]}</span>`;
    panel.querySelector(".bell-aims").innerHTML=orders.map((name,i)=>
      `<button data-aim="${i}" ${t.aim===i?"disabled":""}>${name}${t.aim===i?" · set":""}</button>`).join("");
    select(-1);
  }
  function select(i) {
    aim=i;
    for(const b of panel.querySelectorAll("[data-aim]"))b.setAttribute("aria-pressed",Number(b.dataset.aim)===i);
    panel.querySelector(".bell-advice").textContent=i<0?"Choose a new priority. Everything else stays put.":descriptions[i];
    panel.querySelector('[data-bell="test"]').disabled=i<0;
  }

  function compare() {
    const tick=Math.min(outcome.ticks,c.original.ticks)-1;
    const original=tick===c.original.ticks-1?"original":"base-"+tick;
    const changed=outcome.health?"rescue":outcome.code;
    if(curated)board.innerHTML=`<img src="${path}-${before?original:changed}.jpg?v=24" alt="${before?"Original defense":"Changed defense"} at ${format(tick)}">`;
    else {
      if(!board.querySelector("img"))position();
      for(const b of board.querySelectorAll("[data-tower]")){
        b.disabled=true;
        b.setAttribute("aria-pressed",Number(b.dataset.tower)===tower.index);
      }
    }
    const current=before?c.original:outcome;
    const note=document.createElement("span");
    note.className="bell-clock";
    note.textContent=curated?"At "+format(tick):tower.form.title+" · "+orders[before?tower.aim:aim];
    board.querySelector(".bell-clock")?.remove();
    board.append(note);
    bar.innerHTML=`<div class="bell-switch" role="group" aria-label="Compare defenses">
      <button data-bell="before" ${pressed(before)}>Original</button>
      <button data-bell="after" ${pressed(!before)}>${showingReply?"Returned order":"Your order"}</button>
    </div>${curated && (before||outcome.health)?button("watch",icon("play")+" Replay"):""}`;
    panel.querySelector(".bell-score").innerHTML=`<span>${before?"Original":"New order"}</span>
      <strong>${current.health} HP</strong><strong>${current.stops} stopped</strong><strong>${format(current.ticks)}</strong>`;
  }
  function result(r,shared=false) {
    outcome=r;
    showingReply=shared;
    before=false;
    tower=c.pieces[Math.floor(r.code/5)];
    aim=r.code%5;
    const won=r.health>0, next=cases[index+1];
    const delta=(r.ticks-c.original.ticks)/30;
    const diff=Math.abs(delta)<.05?"The gate fell at the same time.":`The gate fell ${Math.abs(delta).toFixed(1)} s ${delta>0?"later":"earlier"}.`;
    const lesson=won?c.lesson||(shared?"Open this rescue in Village Defender and tap Paste to replay the order.":"Copy the answer and send it back to the player who asked for help."):
      `${r.enemy?.name||"An enemy"} broke through. ${diff}`;
    panel.innerHTML=`<div class="bell-verdict ${won?"good":"bad"}">
        ${label(shared?"Returned answer":won?firstTry?"First try":"Rescue complete":"Try again")}
        <h2 tabindex="-1">${won?"Gate saved":"Gate breached"}</h2></div>
      <div class="bell-move">${portrait(tower.art,"",false)}<div><strong>${tower.form.title}</strong>
        <span>${orders[tower.aim]} ${icon("arrow")} ${orders[aim]}</span></div></div>
      <div class="bell-score" aria-live="polite"></div>
      <p class="bell-lesson">${lesson}</p>
      ${won?button("answer","Copy answer","button "+(curated?"outline":"primary")):""}
      ${won && curated?`<a class="button primary" href="#rescue${next?"/"+next.id:""}">${next?"Next trial":"All trials"} ${icon("arrow")}</a>`:""}
      ${button("plan",won?"Back to board":"Try another order",won?"bell-back":"button primary")}`;
    compare();
    panel.querySelector("h2").focus({preventScroll:true});
    if(window.innerWidth<=800 || board.getBoundingClientRect().top<0)board.scrollIntoView({block:"start"});
  }

  async function watch() {
    const replay=outcome && !before;
    const branch=replay?"rescue":"original";
    board.innerHTML=`<video controls playsinline muted preload="metadata" aria-label="${replay?"Rescue":"Original"} replay at six times speed" poster="${path}-board.jpg?v=24" src="${path}-${branch}.mp4?v=24"></video>`;
    bar.innerHTML=`${button("stop",outcome?"Compare frames":"Back to board")}<span>${replay?"Rescue":"Original"} &nbsp;·&nbsp; 6×</span>`;
    const movie=board.firstChild;
    movie.onerror=()=>{
      if(!movie.isConnected)return;
      board.innerHTML=`<img src="${path}-${branch}.jpg?v=24" alt="Replay unavailable. The defense just before the breach.">`;
      bar.querySelector("span").textContent="Still frame";
    };
    try {await movie.play()} catch {} // Native controls remain available.
  }
  let timer;
  async function copy(answer) {
    const url=base+(answer?"/"+outcome.code:"");
    clearTimeout(timer);
    try {
      await navigator.clipboard.writeText(url);
      toast.textContent=answer?"Answer copied. Send it back to the player.":"Trial link copied.";
      toast.hidden=false;
      timer=setTimeout(()=>toast.hidden=true,2900);
    } catch {
      toast.innerHTML=`<label>Copy this ${answer?"answer":"trial"} link<input readonly></label>${button("close","Done")}`;
      toast.hidden=false;
      const input=toast.querySelector("input");
      input.value=url;
      input.select();
    }
  }

  root.onclick=event=>{
    const b=event.target.closest("button");
    if(!b || b.disabled)return;
    if(b.dataset.tower!==undefined)return choose(c.pieces[Number(b.dataset.tower)]);
    if(b.dataset.aim!==undefined)return select(Number(b.dataset.aim));
    switch(b.dataset.bell){
      case "hint":hint=!hint;if(hint)mark(false);showHint();break;
      case "copy":copy(false);break;
      case "answer":copy(true);break;
      case "close":toast.hidden=true;break;
      case "watch":watch();break;
      case "stop":
        if(outcome)compare();
        else {const saved=aim;plan();select(saved)}
        break;
      case "test":{
        const r=c.outcomes.get(tower.index*5+aim);
        mark(!!r.health);
        result(r);
        break;
      }
      case "before":case "after":
        before=b.dataset.bell==="before";
        compare();
        bar.querySelector('[aria-pressed="true"]').focus({preventScroll:true});
        break;
      case "plan":
        hint=false;
        plan();
        panel.querySelector('[aria-pressed="true"]').focus({preventScroll:true});
        break;
    }
  };
  if(returned){mark(false);result(c.outcomes.get(Number(reply)),true)}
  else plan();
}
