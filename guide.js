"use strict";

const chapters = {
  start:"Your first defense", openings:"Two openings", timing:"Battle controls", merges:"Upgrades & Megas",
  treasury:"The bank", mastery:"Tower mastery", village:"Village upgrades", endless:"Campaign & Endless", saves:"Saves & retries"
};

function plate(file,caption) {
  return `<figure><button class="expand" data-photo="pics/${file}.webp" aria-label="Enlarge ${caption}"><img loading="lazy" src="pics/${file}.webp" alt="${caption}">${icon("zoom")}</button><figcaption>${caption}</figcaption></figure>`;
}
function table(headers,rows) {
  return `<div class="scroll-table"><table><thead><tr>${headers.map(c=>`<th scope="col">${c}</th>`).join("")}</tr></thead>
    <tbody>${rows.map(([name,...rest])=>`<tr><th scope="row">${name}</th>${rest.map(c=>`<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
}
function chapter(id) {
  const k=Object.hasOwn(chapters,id)?id:"start";
  const sections={
    start:`
      <p>In the Village Hall, choose <b>Quick play</b> and <b>Normal</b>. The mill bridge gives you one encounter, 100 health and 520 gold to spend. Leave the hero slot empty for this opening.</p>
      ${plate("Guides-Bridge","Quick play on Normal. The blue arrows show the route to the gate.")}
      <ol>
        <li>Choose <a href="#tower/BellTower">Bell Tower</a> and tap the grass beside the bridge. Keep the road inside its circle. Tap <b>Build</b> to spend 240 gold.</li>
        <li>Build a <a href="#tower/Beacon">Beacon</a> for 220 on the opposite bank. You have 60 left. The bell breaks the snail’s ward and the beam grows stronger as it follows one enemy.</li>
        <li>Tap <b>Defend</b>. Watch the tortoise cross the bridge. Try 2× or 4× speed once both towers have it in reach.</li>
        <li>After the win, choose <b>Play Endless</b> or return to the Hall for your first campaign. Try <a href="#map/Orchard">Millbrook Hollow</a> for one road or <a href="#map/TwinCauseways">Twin Causeways</a> for two.</li>
      </ol>
      ${plate("First-Peal","The Bell Tower’s first ring reaches the Ward Snail at the bridge.")}
      <aside><b>Try a tower for free.</b> Open Practice in the Hall and choose any track. All families are available and the first three copies arrive at level 5 on different paths. Practice leaves campaign saves, XP and records alone.</aside>`,
    openings:`
      <p>Try these on Normal with 520 gold, no hero and no village or mastery bonuses. The results below are from the first five waves of each opening.</p>
      <h3><a href="#map/Orchard">Millbrook Hollow</a></h3>
      ${plate("Opening-Hollow","Galewing covers the bridge. Quillworks waits by the gate.")}
      <p>Put <a href="#tower/Galewing">Galewing</a> at the left end of the central bridge and <a href="#tower/Quillworks">Quillworks</a> near the gate. Its default patch covers the final stretch. This leaves 40 gold.</p>
      <p>After wave 4, spend 160 of your 260 gold on a <a href="#tower/MoonLantern">Moon Lantern</a> behind Galewing. Both return curves finished wave 5 at 100 health. Without the Lantern, a runner slipped by and left 97 health.</p>
      ${plate("Return-Paths","Compare the two return curves before you flip Galewing.")}
      <h3><a href="#map/GlassCaldera">Glass Caldera</a></h3>
      ${plate("Opening-Caldera","Lilywell supplies the Pearl Mortar on the inside bend.")}
      <p>Place <a href="#tower/Lilywell">Lilywell</a> inside the lower turn. Build a <a href="#tower/PearlMortar">Pearl Mortar</a> on the dry spot just to its left. The pair finished wave 5 at full health with 320 gold remaining. Plan space for an air attacker before facing Ashwing.</p>`,
    timing:`
      <p>Follow the arrows from each entrance to the gate. Look for a bend where one tower can cover two stretches of road. Use the circular preview to check reach before spending gold.</p>
      <h3>Pick a site</h3>
      <ul>
        <li><b>Dry ground.</b> Keep the foundation off the path and clear of landmarks. Both heroes use dry sites too.</li>
        <li><b>Water.</b> Tide Mill, Reef Choir and Pearl Mortar need enough water for their whole base. <a href="#tower/Lilywell">Lilywell</a> can supply an eligible dry spot. Choose <b>Water guests</b> to inspect the link.</li>
        <li><b>Crossings.</b> Plasma Portal, Rune Gate and Silkspan stretch over the road. Place both posts on dry land.</li>
      </ul>
      <h3>Move the view</h3>
      <p>Drag the map when the preview is closed. Pinch or use two fingers during placement. The frame beside the house returns to the overview. Collapse the Towers list for more room. Use <b>Edit picks</b> to put six favorites at the top on every map.</p>
      <h3>Give orders</h3>
      <p>Pause to place, upgrade, sell or queue a power. Queued powers fire before enemies move again. Inspect a tower to change targeting or switch its power between Auto and manual. A sale returns 75% of the actual cost, rounded down.</p>
      <p><b>Auto-play</b> moves straight to the next wave. Switch it off for planning time after the current wave. Boss introductions, rewards and tactical pause still wait for you.</p>`,
    merges:`
      <p>Build one family three times. At level 3 give each copy a different path. At level 5 each gains its own power. Inspect any path in the <a href="#towers">tower collection</a> to see how much gold to save.</p>
      ${plate("Upgrade-Paths","Twelve paths for Clockfinch, Lilywell, Quillworks and Galewing.")}
      <h3>Merge three level 5 towers</h3>
      <p>Select one copy and tap <b>Merge</b>. Check one tower from each path. Pick <b>Choose location</b> and tap a free site or reuse a contributor’s base. Confirm the merge for 1,500 gold before discounts. The new tower keeps the longest remaining cooldown and starts its ultimate on Auto.</p>
      ${plate("Merges","The merged forms of the four new families alongside Dragonvault.")}
      <h3>Forge a Mega</h3>
      <p>Combine three merges of the same family, nine original towers in all. Choose <b>Mega</b>, confirm the three contributors, choose a location and tap <b>Forge</b>. The forge costs another 10,000 gold.</p>
      ${table(["Family","Mega","Power"],towers.filter(t=>t.mega).map(t=>[t.name,`<a href="#tower/${t.id}/Mega">${t.mega.name}</a>`,t.mega.ability]))}
      <aside>In Practice, choose <b>Use a merged copy</b> while previewing each contributor. Place three, then forge for free.</aside>`,
    treasury:`
      <p>Build a <a href="#tower/CrownTreasury">Crown Treasury</a> for 340 gold on dry ground. Each bank pays separately after a full wave. A vault placed during combat or tactical pause starts earning on the next wave.</p>
      <p>Level 1 earns 30 gold, level 2 earns 45. At level 3, decide whether you prefer steady income, savings interest or tolls. These base payouts exclude boosts and mastery.</p>
      ${table(["Path","Level 3","Level 4","Level 5"],[["Royal Mint","65","90","120"],["Interest Vault","45 + 3%","45 + 5%","45 + 8%"],["Toll House","45 + 1 per foe","45 + 2 per foe","45 + 3 per foe"]])}
      <p>Interest uses up to 1,500 gold held at wave clear, before any bank pays. A Toll House counts the first 40 different enemies in reach. At level 5, Double Shift adds 60 gold, Compound doubles interest, and Market Day doubles tolls.</p>
      <h3>From Grand Reserve to Dragonvault</h3>
      <p><a href="#tower/CrownTreasury/Crown">Grand Reserve</a> combines the three incomes. Royal Dividend doubles the payout. Forge three Reserves and spend 10,000 gold to wake <a href="#tower/CrownTreasury/Mega">Dragonvault</a>.</p>
      ${plate("Dragonvault","Three emeralds above the bank mark a full hoard.")}
      <p>Dragonvault pays three Royal Dividends each wave and earns one emerald per full wave. Select <b>Collect</b> for 400, 1,000 or 1,800 extra gold at one, two or three gems. Auto waits for all three.</p>${play("bank","Watch a payout")}`,
    mastery:`
      <p>Open <b>Towers</b> in the Hall. Pick a family, a path and a rank. Switch between <b>Current</b> and <b>Preview</b> to compare a single enemy with a pack. Support towers train beside a Beacon.</p>
      <h3>Where the XP goes</h3>
      <p>Defeats pay 6 XP, assists pay 3 and bosses pay five times as much. Each qualifying Crown Treasury payout earns 12 XP per contributing vault. The three paths split credit evenly until level 3. From then on, XP goes to the chosen path.</p>
      <p>Each of the 84 paths has its own balance, shared across maps and copies. Merged attacks keep earning on their original paths. A merged Plasma Portal splits each crossing between the three.</p>
      <h3>Learn a rank</h3>
      <p>Tap <b>Learn</b> to spend 90, then 270, then 600 path XP. The permanent bonuses apply once a tower specializes. In-battle upgrades still cost gold.</p>
      <aside>For a support experiment, place <a href="#tower/SpiritTotem">Spirit Totem</a> near an attacker. Its range boosts stack up to 100%, speed and damage up to 75% each. Select the attacker to see which bonuses are active.</aside>`,
    village:`
      <p>You start with 19 tower families. After waves 10 and 20, and after the final boss briefing, pick an unlock until all nine remaining families are yours. The choice is permanent across campaigns.</p>
      <h3>Improve the village</h3>
      <p>Win on three different campaign tracks to claim the Workshop, Watchtower and Shrine in your chosen order. They discount the first level 2 purchase by 10%, extend attacking tower reach by 3% and shorten ability cooldowns by 5% in future battles.</p>
      <p>Each defeat earns 1 village XP, bosses add 100, and every cleared wave adds 30. Earn a level every 200 XP up to level 400. Each tenth level gives you a permanent upgrade to spend under <b>Village</b>. Each building has four upgrades.</p>
      ${table(["Building","Per upgrade"],[
        ["Workshop","5 percentage points off the first level 2 purchase"],
        ["Watchtower","1 percentage point of extra reach"],
        ["Shrine","2 percentage points off cooldowns"],
        ["Treasury","20 starting gold"],["Infirmary","5 starting health"],
        ["Hero Lodge","10 gold off hero deployment"],["Harbor","3 percentage points of aquatic reach"],
        ["Gatehouse","3 percentage points of crossing damage"],["Foundry","50 gold off the first ordinary merge"],["Festival Hall","Half a second of extra chant time"]
      ])}`,
    endless:`
      <p>All four map tiers are open from the start. The tier describes the layout. The difficulty you choose separately sets wave count, enemy strength and starting gold.</p>
      ${table(["Difficulty","Waves","Gold","Early bosses"],[["Easy",30,700,"None"],["Normal",50,520,"None"],["Hard",70,460,"15"],["Insane",100,400,"10 and 20"]])}
      <p>Hard adds a reinforcement eight seconds into the final fight. Insane adds another at sixteen seconds. On Insane the regional finale comes at wave 90, followed by the Black Dragon at 100. A boss that reaches the gate ends the attempt.</p>
      ${plate("Wave-30","Several towers cover the bridge in Millbrook Hollow at wave 30.")}
      <h3>Beyond victory</h3>
      <p>Choose <b>Play Endless</b> to keep your defense, health, gold, cooldowns and any unused retry. The bridge resumes at wave 2. Campaigns continue at 31, 51, 71 or 101. A boss returns every tenth wave from wave 40, or 30 on the bridge.</p>
      <p>At waves 100, 200, 300, 400 and 500, one dragon takes the entire road. Each color adds a layer of armor. Keep air defense ready and overlap your ground attacks at landing spots. The boss rotation resumes at wave 510.</p>
      ${link("bestiary/Dragon","Study the five dragons")}`,
    saves:`
      <p>Tap the house to pause and return to the Hall. Each of the 35 maps holds one local battle, including its Endless continuation. Choose a saved card and tap <b>Continue</b> to return in tactical pause.</p>
      <h3>Retry a wave</h3>
      <p>Once per battle, a free retry restores the start of a failed wave. Only village XP beyond the previous attempt’s total for that wave is added. Your retry carries into Endless if you still have it.</p>
      <h3>Change a hero or difficulty</h3>
      <p>Choose <b>Restart</b> on the saved card. Pick the new settings, then choose <b>Replace save &amp; start</b> to replace just that battle. <b>Keep save</b> cancels. Medals, permanent progress and other maps stay with your village.</p>
      <p>Each map tracks medals and the best completed Endless wave separately for each difficulty. Earlier 30-wave saves keep Classic timing until restarted.</p>
      ${link("maps","Find your next map")}`
  };
  const order=Object.keys(chapters),next=order[order.indexOf(k)+1];
  return `<section class="wrap content guide">
    ${heading("Player handbook","Field guide","Start at the mill bridge or choose the part of the game you want to learn.")}
    <div class="pages">
      <nav aria-label="Guide chapters">${Object.entries(chapters).map(([key,title],i)=>`<a href="#guide/${key}" ${key===k?'aria-current="page"':""}><small>${String(i+1).padStart(2,"0")}</small>${title}</a>`).join("")}</nav>
      <article><h2>${chapters[k]}</h2>${sections[k]}
        ${next?`<div class="next">${link("guide/"+next,"Next · "+chapters[next])}</div>`:""}
      </article>
    </div>
    </section>`;
}

const heroes = [
  {id:"HolyPriest",name:"Holy Priest",price:320,role:"Healing & protection",intro:"Place the Priest where the road turns near the gate. His healing after each full wave builds a reserve for the next leak.",
    powers:[
      ["1","Healing","Restore 1 health after each full wave. At levels 5, 10 and 20, healing rises to 2, 3 and 4. Excess healing fills a 12-point reserve."],
      ["3","Sanctuary","Spend grace to strike a patch of road repeatedly. From level 5, the light also reveals hidden enemies."],
      ["10","Last Vigil","Spend up to three grace to shield the village for eight seconds and send a wave back down the road."],
      ["20","Every road","Last Vigil can now reach every approach. Its shield absorbs damage before the reserve. A boss at the gate still ends the battle."]
    ]},
  {id:"Null",name:"Null",price:360,role:"Spell interception",intro:"Set Null near a bend where support enemies travel with the pack. To save a reversal, switch Auto off and tap Arm.",
    powers:[
      ["1","Trace","Target visible support casters first, then follow the selected priority."],
      ["3","Hijack","Reverse a support spell up to once every 22 seconds. Wards expose, haste slows, and healing deals 40 damage. A lone dragon takes 6% more damage for three seconds."],
      ["10","Blackout","Break wards, reveal hidden foes and silence casters for six seconds. Bosses take 12% more damage for four seconds. The power recharges in 50 seconds."],
      ["20","Afterimage","Echo Blackout for three seconds on the busiest other road, or on another stretch of the same road."]
    ]}
];
function heroPage() {
  return `<section class="wrap content">
    ${heading("Two companions","Heroes","Choose one hero or start without one. Deploy on dry ground, earn 100 XP per full wave and grow from level 1 to 20.")}
    <div class="heroes">${heroes.map(h=>`<article class="hero-card" id="entry-${h.id}">
      <div class="hero-bust">${portrait(h.id,"",false)}</div>
      <div>${label(h.role)}<h2>${h.name}</h2>${money(h.price)}<p>${h.intro}</p>
      <dl>${h.powers.map(([level,name,text])=>`<dt><span>Lv ${level}</span>${name}</dt><dd>${text}</dd>`).join("")}</dl></div>
    </article>`).join("")}</div>
    <div class="field-notes"><div>${label("Keep your hero")}<p>Both powers start on Auto. Try them at any level in Practice. Win a campaign with a deployed hero to unlock a portrait rim. Defeat the Black Dragon to earn a cosmetic upgrade.</p></div>
    <div>${label("Arcane companion")}<p>Looking for Iris? She is a tower in the Arcane school. Pair her delayed curse with Null’s reversals.</p>${link("tower/Iris","Explore Iris")}</div></div></section>`;
}
function library() {
  const videos = [
    ["the-last-bell","1:12","The village at dusk, from the first warning to the dragon’s arrival."],
    ["five-towers","0:40","Five close encounters, from Dragonvault’s payout to Galewing’s return pass."],
    ["spin","0:08","A studio view of all five designs from every side."],
    ["dragons","0:12","Five milestone encounters, from wave 100 to wave 500."],
    ["null-and-iris","0:11","A hero and an Arcane tower turn a packed road against itself."],
    ["bank","0:11","Watch the vault open and compare payouts in battle."]
  ];
  const books=[
    ["Five-Towers","Five new towers","17 pages · 46 MB","Current guide","Five designs, two opening strategies, all twelve new paths and the original art studies.","CrownTreasuryMega"],
    ["Field-Guide","The original field guide","35 pages · 13 MB","Design archive","Early proposals for the campaign, maps and Mega towers. Some of these plans changed during development.","BellTower"],
    ["Heroes","Null & Iris","10 pages · 8 MB","Design archive","An early playtest and hero concepts. In the current roster Null is a hero and Iris belongs to Arcane.","Null"]
  ];
  return `<section class="wrap content library">
    ${heading("Films & illustrated books","The library","Watch the village come to life, study a battle up close or keep a copy of an illustrated guide.")}
    <div class="library-videos">${videos.map(([id,time,desc])=>`<button class="film" data-film="${id}" aria-haspopup="dialog">
      <span class="still"><img src="films/${id}.${id==="the-last-bell"?"webp":"jpg"}" alt="" loading="lazy"><span class="play-round">${icon("play")}</span><time>${time}</time></span>
      <strong>${films[id]}</strong><span>${desc}</span></button>`).join("")}</div>
    <div class="section-title"><h2>Illustrated guides</h2>${link("guide","Read online")}</div>
    <div class="books">${books.map(([file,title,size,tag,desc,id])=>`<a class="book-card" href="books/Village-Defender-${file}.pdf">
      <div class="book-cover">${portrait(id)}${icon("book")}</div>
      <div>${label(tag)}<h3>${title}</h3><p>${desc}</p><span>Open PDF ${icon("launch")}</span><small>${size}</small></div>
      </a>`).join("")}</div>
    <h2>From the studio</h2>
    <p>See each new tower up close. Choose a model to enlarge the studio render.</p>
    <div class="studio">${["Quillworks","Clockfinch","Dragonvault","Lilywell","Galewing"].map(n=>plate(n,n)).join("")}</div>
    ${plate("Showcase","Quillworks, Clockfinch, Dragonvault, Lilywell and Galewing.")}
    <p class="note">The short films use staged encounters and close cameras. Galewing’s pass in Five New Towers plays at half speed. The live collection reflects Build 17.</p>
    </section>`;
}
