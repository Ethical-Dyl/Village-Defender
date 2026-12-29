"use strict";

const chapters = {
  start:"Your first defense", updates:"What’s new", league:"Village League", achievements:"Achievements", relay:"Living Villages & Dragon Relay",
  tutorial:"Village tutorial", openings:"Two openings", timing:"Tower placement & controls",
  scouting:"Wave preview & inspection", practice:"Practice any wave", stats:"Battle statistics", synergy:"Tower synergy", rescue:"Rescue Bell", daily:"Daily Bell",
  recruit:"Recruiting heroes", merges:"Upgrades & Megas", treasury:"The bank", mastery:"Tower mastery",
  village:"Village upgrades", prestige:"Sky Gardens & prestige", endless:"Campaign & Endless", saves:"Maps, saves & retries", transfer:"Village backups", settings:"Settings"
};
const awards=[
  ["First Light","Win a map to light your first village lantern.",5],
  ["Founding Day","Claim all three village buildings.",5],
  ["Watchfires","Light lanterns on five different maps.",10],
  ["Crossroads","Light lanterns on 15 different maps.",10],
  ["Lamplighter","Light lanterns on 25 different maps.",15],
  ["No Village in the Dark","Light all 35 village lanterns.",25],
  ["Council Seat","Reach village level 50.",5],
  ["Bustling Streets","Reach village level 200.",10],
  ["Above the Clouds","Enter Prestige to open the Sky Gardens.",15],
  ["Cloud Orchard","Reach Prestige 50.",10],
  ["High Noon","Reach Prestige 100.",15],
  ["Crown of the Sky","Max out all five Sky Garden buildings.",30],
  ["Ribbon Box","Earn 10 different map medals.",5],
  ["A Shelf of Silver","Earn 35 different map medals.",10],
  ["Half the Treasury","Earn 70 different map medals.",15],
  ["Room for One More","Earn 105 different map medals.",20],
  ["Every Last Medal","Earn all 140 map medals.",35],
  ["Four Ribbons","Win one map on all four difficulties.",10],
  ["Through the Thorns","Win your first map on Insane.",5],
  ["Three Crowns Fall","Win Crownreach on Insane.",10],
  ["Lotus in the Storm","Win Lotus Delta on Insane.",10],
  ["Checkmate","Win Rook’s Gambit on Insane.",15],
  ["Laurel Grove","Win all four difficulties on 10 maps.",20],
  ["Fearless","Earn the Insane medal on every map.",30],
  ["Midnight Scale","Defeat a Black Dragon outside Relay.",5],
  ["Red Sky","Defeat a Red Dragon in Endless.",10],
  ["Blue Horizon","Defeat a Blue Dragon in Endless.",10],
  ["Winter’s End","Defeat a White Dragon in Endless.",15],
  ["Heart of Gold","Defeat a Gold Dragon in Endless.",20],
  ["A Thousand Waves","Clear wave 1,000 in Endless.",30],
  ["Wings at the Gate","Win your first Dragon Relay.",10],
  ["Five Flights","Win Dragon Relay on five different maps.",15],
  ["Wing Commander","Win Dragon Relay on 15 different maps.",20],
  ["Every Sky","Win Dragon Relay on all 35 maps.",30],
  ["Gilded Crest","Earn all four medals and win Relay on one map.",15],
  ["The Golden Atlas","Collect the Gilded Crest on all 35 maps.",40],
  ["All Aboard","Defeat the Tide Regent on five different maps.",10],
  ["Keeper of Souls","Defeat 100,000 enemies to recruit Grimm.",15],
  ["Queen of the Vale","Win Honeyglass Vale on all four difficulties.",10],
  ["Five of Each","Defeat five dragons of each color outside Relay.",25],
  ["Storm Guardian","Defeat a Black Dragon with Stewcules deployed.",10],
  ["The Magnificent Seven","Win a full map with each hero deployed.",25],
  ["Apprentice","Buy your first tower mastery rank.",5],
  ["Open Arsenal","Unlock all nine tower families earned in battle.",10],
  ["Branching Out","Buy all three ranks on one tower path.",5],
  ["Threefold","Buy all nine ranks for one tower family.",10],
  ["Guildmaster","Master all nine ranks in 10 tower families.",20],
  ["Master of All Trades","Buy all 261 tower mastery ranks.",35],
  ["Morning Drill","Complete your first tutorial lesson.",5],
  ["Cover to Cover","Complete all 25 tutorial lessons.",10],
  ["Last Crossing","Save The Last Crossing in Rescue Bell.",5],
  ["Snow Patrol","Save Whiteout in Rescue Bell.",5],
  ["Night Watch","Save Night Watch in Rescue Bell.",10],
  ["Answer Every Call","Save all five Rescue Bell trials.",15],
  ["Bell Ringer","Solve your first Daily Bell puzzle.",5],
  ["Seven Chimes","Solve seven Daily Bells. Archive days count.",5],
  ["A Month of Bells","Solve 30 Daily Bells. Archive days count.",10],
  ["The Full Cycle","Solve 56 Daily Bells. Archive days count.",15],
  ["A Season of Service","Solve 90 Daily Bells. Archive days count.",20],
  ["The Long Watch","Solve 180 Daily Bells. Archive days count.",35]
];

function leagueBoards() {
  const boards=[
    ["dragonslayer","Dragonslayer","Slay dragons in campaign and Endless."],
    ["defender","Defender","Defeat enemies in campaign and Endless."],
    ["medalhunt","Medal Hunt","Win each map on each difficulty once a week."]
  ];
  return `<div class="league-boards">${boards.map(([id,title,goal])=>`<div>
    <img src="pics/weekly-${id}.webp" width="480" height="480" alt="" loading="lazy">
    <div><b>${title}</b><small>${goal}</small></div>
  </div>`).join("")}</div>`;
}

function awardBook() {
  const groups=["Village","Campaign","Dragons","Mastery","Rescue"];
  return `<div class="award-book">${groups.map((title,chapter)=>{
    const goals=awards.slice(chapter*12,chapter*12+12);
    const total=goals.reduce((sum,goal)=>sum+goal[2],0);
    return `<details ${chapter===0?"open":""}>
      <summary>${title}<span>12 goals · ${total} pts</span></summary>
      ${goals.map(([name,goal,points],i)=>{
        const n=chapter*12+i;
        return `<div class="award-goal">
          <svg aria-hidden="true" viewBox="${n%10*160} ${Math.floor(n/10)*160} 160 160"><image width="1600" height="960" href="pics/league-awards.webp"/></svg>
          <div><b>${name}</b><small>${goal}</small></div><strong>${points} pts</strong>
        </div>`;
      }).join("")}
    </details>`;
  }).join("")}</div>`;
}

const guideKeywords = {
  league:"Game Center weekly leaderboards scores Dragonslayer enemies Defender Medal Hunt standings join opt in opt out private rankings",
  achievements:"Game Center sync badges goals 880 points "+awards.map(a=>a[0]).join(" "),
  relay:"Gilded Crest Complete lantern wings laurel medals wave 500 Stewcules Northstar Dragon Relay village gate",
  updates:"iOS TestFlight beta builds 21 22 23 24 25 build 26 Daily Bell tutorial synergy iCloud village backups Watch Mode Grimoire Village Hall Skywatch Moon Lantern Mountain Brute Royal Salute Hungry Grimoire Worldheart Eclipse",
  tutorial:"first steps first run training exercises lessons beginner learn placement merge forge Mega",
  synergy:"partners Clockfinch Dragonvault mega gold Crown Treasury Spirit Totem Worldheart Lilywell aura ally ability cooldown support",
  daily:"Daily Rescue Bell today puzzle challenges streak archive masked Dawn Royal Salute pin Hungry Grimoire",
  transfer:"iCloud GameSave iCloud Drive export import file move device transfer handoff restore recovery Mac Apple Account undo JSON backups",
  merges:"Quick Megas prestige favorites masks Dawn Dusk Worldheart forge",
  timing:"drag finger placement assist coverage targeting sidebar picks",
  scouting:"scout enemy details routes health defenses gate damage",
  practice:"pick wave single enemy finale",
  stats:"stats damage assists defeats gate saves gold",
  rescue:"trial order priority puzzle paste share answer retry",
  prestige:"observatory level 400 ranks XP",
  saves:"navigation favorites medals filters active unfinished maps",
  settings:"music sound effects haptics placement assist battery frame rate fps adaptive Watch Mode Picture in Picture PiP Auto-play boss pause tower unlock"
};
const skyBuildings = [
  ["Windspire","Windspire","+3% tower damage against airborne enemies"],
  ["SunForge","Sun Forge","+3% tower damage against armored enemies"],
  ["StarArchive","Star Archive","+2% tower damage against bosses"],
  ["Moonwell","Moonwell","Restore 1 HP every fifth wave, up to full health"],
  ["SkyOrchard","Sky Orchard","Earn 15 gold every fifth wave"]
];

// The UTC day and starting position mirror DailyBell and BellCalendar in the game.
// Keep the solutions in the game. The guide shows only what you see before playing.
const dailyPositions=[
  ["Pin","Orchard","Orchard Salute",25,13],
  ["Mask","TwinCauseways","A Mask for Two Roads",26,1],
  ["Book","Crownreach","The Crown’s Last Page",26,20],
  ["Pick","GlassCaldera","Embers in Pursuit",22,17],
  ["Pin","Honeyglass","Honey and Powder",27,14],
  ["Mask","Glowcap","Glowcap Thunder",24,9],
  ["Book","Saffron","Ink in the Dunes",17,21],
  ["Pick","Jade","A Hive in Waiting",17,1],
  ["Pin","Corsair","Corsair’s Volley",24,13],
  ["Mask","Frostglass","The Frozen Storm",28,1],
  ["Book","Cloudspire","High Altitude",25,23],
  ["Pick","Redrock","Redrock Chill",12,9],
  ["Pin","Lotus","Smoke on the Delta",20,7],
  ["Mask","BrassPost","The Brass Spear",28,13],
  ["Book","Ciderbend","A Page in the Press",21,17],
  ["Pick","KiteMeadow","Against the Wind",23,1],
  ["Pin","KilnSpiral","Kiln Fire",19,1],
  ["Mask","Shellsong","A Prism at Dawn",27,1],
  ["Book","RibbonFalls","Inkfall",19,10],
  ["Pick","IndigoWorks","A Deeper Shade",24,30],
  ["Pin","Whalebone","Broadside",19,1],
  ["Mask","FloatingOpera","The Last Aria",28,1],
  ["Book","Corkwood","Bound in Bark",17,10],
  ["Pick","Raincatcher","After the Rain",25,4],
  ["Pin","Saltwind","A Pinch of Salt",27,1],
  ["Mask","Needlepoint","The Needle’s Eye",21,1],
  ["Book","Ironroot","The Iron Binding",19,10],
  ["Pick","Amber","Spear in Amber",17,38],
  ["Pin","MirrorTarn","Still Water",17,4],
  ["Mask","RooksGambit","A Rook at Dawn",20,9],
  ["Book","Lockkeeper","A Book of Locks",25,1],
  ["Pick","BasaltChoir","A Cold Refrain",23,1],
  ["Pin","SilentArchive","Break the Silence",20,4],
  ["Mask","Orchard","The Mill’s Light",29,13],
  ["Book","TwinCauseways","A Tale of Two Roads",25,20],
  ["Pick","Crownreach","Lightning at the Crown",29,15],
  ["Pin","GlassCaldera","A Shot Through Glass",27,1],
  ["Mask","Honeyglass","The Queen’s Guard",22,1],
  ["Book","Glowcap","By Lantern Light",23,1],
  ["Pick","Saffron","A Thorn in Time",24,25],
  ["Pin","Jade","Scatter the Steps",21,1],
  ["Mask","Whalebone","Whalebone Echo",29,1],
  ["Book","Frostglass","Frozen Pages",21,1],
  ["Pick","Cloudspire","Cloud of Bats",15,3],
  ["Pin","KiteMeadow","Aiming High",23,7],
  ["Mask","Saltwind","A Storm in Salt",28,9],
  ["Book","Starfall","The Midnight Index",23,1],
  ["Pick","Ciderbend","The Orchard Hunter",20,8],
  ["Pin","IndigoWorks","Blue Smoke",19,1],
  ["Mask","SilentArchive","Keeper of Secrets",29,1],
  ["Book","Shellsong","The Tide Table",25,17],
  ["Pick","RibbonFalls","Water to Ice",16,12],
  ["Pin","Raincatcher","Through the Rain",23,25],
  ["Mask","Redrock","Red Frost",27,24],
  ["Book","BrassPost","The Brass Binding",19,4],
  ["Pick","Corkwood","Winterwood",20,39]
];
function dailyCard() {
  const day=Math.floor(Date.now()/86400000);
  const [kind,id,title,wave,hp]=dailyPositions[day%dailyPositions.length];
  const map=byId(maps,id);
  const [art,task]={
    Pick:["HallRescue","Change one tower’s target priority."],
    Pin:["RoyalSalute","Pin the landing spot for Royal Salute."],
    Mask:["SpiritTotemMega","Choose who carries the Dawn mask."],
    Book:["MoonLantern","Choose a site for Hungry Grimoire."]
  }[kind];
  const date=new Date(day*86400000).toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric",timeZone:"UTC"});
  return `<div class="bell-date" data-day="${day}">
    <a class="daily-map" href="#map/${id}" aria-label="Study the roads of ${map.name}">
      <img src="atlas/${id}-mini.webp?v=26" width="800" height="432" alt="">
    </a>
    <div class="daily-copy">
      ${label("Daily Bell · "+date+" UTC")}
      <strong>${title}</strong>
      ${link("map/"+id,map.name)}
      <div class="daily-stats">Wave ${wave}<span>·</span>${hp} HP</div>
      <div class="daily-task">${portrait(art)}<span>${task}</span></div>
    </div>
  </div>`;
}

function previewLinks() {
  const features=[
    ["achievements","HallMedal","60 achievements","Browse five chapters worth 880 points"],
    ["relay","GoldDragon","Dragon Relay","Earn wings and a Gilded Crest"],
    ["settings","HallGear","Watch Mode","Keep playing as you return from PiP"]
  ];
  return `<div class="new-guides">${features.map(([page,art,title,copy])=>`<a href="#guide/${page}">
    ${portrait(art)}<span><b>${title}</b><small>${copy}</small></span>${icon("arrow")}</a>`).join("")}</div>`;
}

function refreshBell() {
  const card=document.querySelector(".bell-date");
  if(card && Number(card.dataset.day)!==Math.floor(Date.now()/86400000))card.outerHTML=dailyCard();
  setTimeout(refreshBell,86400000-Date.now()%86400000+100);
}
refreshBell();

function plate(file,caption,width=1704,height=786) {
  return `<figure><button class="expand" data-photo="pics/${file}.webp" aria-label="Enlarge ${caption}"><img loading="lazy" width="${width}" height="${height}" src="pics/${file}.webp" alt="${caption}">${icon("zoom")}</button><figcaption>${caption}</figcaption></figure>`;
}
function table(headers,rows) {
  return `<div class="scroll-table"><table><thead><tr>${headers.map(c=>`<th scope="col">${c}</th>`).join("")}</tr></thead>
    <tbody>${rows.map(([name,...rest])=>`<tr><th scope="row">${name}</th>${rest.map(c=>`<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
}
function chapter(id) {
  const k=Object.hasOwn(chapters,id)?id:"start";
  const sections={
    start:`
      <p>New to the game? Follow the opening below or try the <a href="#guide/tutorial">four playable lessons</a> in the TestFlight beta.</p>
      <aside><a href="play/">Play Millbrook Hollow in your browser</a> with all 28 towers unlocked. Choose <a href="#guide/openings">an opening</a> and defend through wave 50. Your run ends if you reload or close the page.</aside>
      <p>On iPhone or iPad, open the Village Hall and choose <b>Quick play</b> and <b>Normal</b>. The mill bridge gives you one encounter, 100 health and 520 gold to spend. Leave the hero slot empty for this opening.</p>
      ${plate("Guides-Bridge","Quick play on Normal. The blue arrows show the route to the gate.",1580,729)}
      <ol>
        <li>Choose <a href="#tower/BellTower">Bell Tower</a> and tap the grass beside the bridge. Keep the road inside its circle. Tap <b>Build</b> to spend 240 gold.</li>
        <li>Build a <a href="#tower/Beacon">Beacon</a> for 220 on the opposite bank. You have 60 left. The bell breaks the snail’s ward and the beam grows stronger as it follows one enemy.</li>
        <li>Tap <b>Defend</b>. Watch the tortoise cross the bridge. Try 2× or 4× speed once both towers have it in reach.</li>
        <li>After the win, choose <b>Play Endless</b> or return to the Hall for your first campaign. Try <a href="#map/Orchard">Millbrook Hollow</a> for one road or <a href="#map/TwinCauseways">Twin Causeways</a> for two.</li>
      </ol>
      ${plate("First-Peal","The Bell Tower’s first ring reaches the Ward Snail at the bridge.",1560,878)}
      <aside><b>Try a tower for free.</b> Open Practice in the Hall and choose any track. All families are available and the first three copies arrive at level 5 on different paths. Practice leaves campaign saves, XP and records alone.</aside>`,
    updates:`
      ${label("Build 26 · TestFlight")}
      <h3>How many dragons can you bring down in a week?</h3>
      <p>Build 26 is live for iPhone and iPad on TestFlight. Open <a href="#guide/league">Village League</a> for three weekly Game Center boards. Choose whether to compete each week, or work through <a href="#guide/achievements">60 achievements</a> at your own pace.</p>
      ${leagueBoards()}
      <p><a href="https://testflight.apple.com/join/bsVrftpp">Join the iPhone and iPad beta on TestFlight</a> and open <b>Village Hall → League</b>.</p>
      ${plate("field-hall","In Village Hall, tap League just below Rescue Bell to see weekly standings and achievements.")}
      <h3>Light all 35 gates</h3>
      <p>Look for the emblem above each village gate. Earn four medals and win <a href="#guide/relay">Dragon Relay</a> on the same map to give its card a Gilded Crest.</p>
      ${plate("village-gate","Millbrook Hollow’s apple lantern with its laurel and dragon wings.",1056,704)}
      <h3>Back on the battlefield</h3>
      <p>Follow the new riverbanks and stone edges around the bends. Zoom in for a closer look at the trees, towers, heroes and enemies.</p>
      ${plate("millbrook-bend","The river bend and the shaded road through Millbrook Hollow.")}
      <p>With Auto-play on, your music can keep playing while you go Home. Swipe back from <a href="#guide/settings">Picture in Picture</a> to continue the fight at the same speed.</p>
      <h3>Build 25 · A new defense every day</h3>
      <p>The gate is about to fall. You can change one thing. The <a href="#guide/daily">Daily Bell</a> adds a 56-day rotation to Rescue Bell. Study today’s map here or <a href="#rescue">play the five original trials</a> in your browser.</p>
      ${dailyCard()}
      <h3>From first placement to a full village</h3>
      <p>Practice placing towers and forging Megas in the <a href="#guide/tutorial">village tutorial</a>. Check <a href="#guide/synergy">Tower synergy</a> to see which neighbors a support tower can help.</p>
      ${plate("Partners","Pinned, ready or excluded? The Synergy panel tells you what Clockfinch does for each neighbor.",2622,1206)}
      <p>Tower placement is smoother on crowded maps. Building and selling still save each change immediately. A damaged checkpoint can fall back to an earlier copy.</p>
      <p><a href="#guide/transfer">Village backups</a> let you move between iPhone and iPad with iCloud. You can also move a whole village by file. Review both saves before choosing one.</p>
      <h3>A steadier Watch Mode</h3>
      <p>The Picture in Picture camera holds its position when towers fire. Build a tower or sell one and the little map refreshes after you finish placing it.</p>
      <p>Each <a href="#tower/MoonLantern">Hungry Grimoire</a> bat now bites once, reveals its prey and vanishes. The next bat flies straight from the book.</p>
      ${play("Grimoire","Watch the new spirit attack")}
      <h3>Build 24 · Spears, spirits & a royal salute</h3>
      <p>In the <a href="https://testflight.apple.com/join/bsVrftpp">iPhone and iPad beta</a>, a Cyclops guards the skies and a goblin gunner takes aim at the next bend. Try them together in <a href="#guide/practice">Practice</a>.</p>
      ${plate("Artillery","Mountain Brute with his spear and the Royal Salute gunner at his cannon.",1920,1080)}
      <p><a href="#tower/Skywatch">Mountain Brute</a> can hit a flyer and skewer a ground enemy underneath it with one throw. Give <a href="#tower/RoyalSalute">Royal Salute</a> room to fire. The gunner leads moving targets. Tap <b>Pin spot</b> to cover a bend between the orange and mint rings, then <b>Auto aim</b> to let him choose again.</p>
      ${play("Battery","Watch the pair defend the bridge")}
      <p><a href="#tower/MoonLantern">Hungry Grimoire</a> sends a bat spirit after hidden enemies. Allies can hit a hidden foe once the bat reveals it.</p>
      <aside><b>Returning to a save?</b> Your Skywatch becomes Mountain Brute. Moon Lantern becomes Hungry Grimoire. Both keep their upgrades, picks and mastery.</aside>
      <h3>One shrine, three places</h3>
      <p>Forge <a href="#tower/SpiritTotem/Mega">Worldheart Totem</a> to send two masks across the map. With Spirit Chorus, an idle attacker wearing a mask can fire back toward the shrine. On <a href="#tower/SunDial/Mega">Eclipse Engine</a>, follow the glowing shadow hand to see which enemies Stolen Noon can rewind.</p>
      ${play("SpiritChorus","See Spirit Chorus")} ${play("Eclipse","Watch Stolen Noon")}
      <p>At Prestige 10, pin your first <a href="#guide/merges">Quick Mega</a> to build the entire recipe in one go. You can also follow an Auto-play battle in Picture in Picture with <a href="#guide/settings">Watch Mode</a>.</p>
      <p>Playing with friends? <a href="#guide/rescue">Rescue Bell</a> now opens shared positions with Royal Salute and Worldheart. Try the updated <a href="#rescue/undertow">Under the Shell</a> trial.</p>
      <h3>Build 23 · A village in the clouds</h3>
      ${plate("Hall","The redesigned Village Hall, with its gilded sign and shortcuts to the map, towers and trials.",1920,886)}
      <p>Visit the cliffside observatory at twilight, then switch back to the river. Once your level 400 village has all 40 upgrades, <a href="#guide/prestige">prestige</a> opens 200 levels and 20 upgrades across five new buildings. You keep your existing village and saves.</p>
      <h3>Build 22 · One order to save the gate</h3>
      ${plate("Defeat","The results screen names the enemy that broke through. Check your stats, look for a rescue or use your free retry.",1760,812)}
      <p>Try the <a href="#rescue">five Rescue Bell trials</a> here or in the Hall. After a campaign loss, <a href="#guide/rescue">replay a solvable wave</a> and share it with a friend. The tower sidebar, upgrades, map cards, menus and battle reports have a new look.</p>
      <h3>Build 21 · Scout the roads</h3>
      ${plate("Scouting","Select a creature in Wave preview to see its route before the first enemy arrives.")}
      <p><a href="#guide/scouting">Inspect an enemy</a>, <a href="#guide/timing">drag a tower above your finger</a> and check the green road coverage. Try a wave or a single enemy in <a href="#guide/practice">Practice</a>, then compare your towers in <a href="#guide/stats">Stats</a>.</p>
      <p>Star a map, <a href="#guide/saves">filter your saves</a> and adjust <a href="#guide/settings">sound, haptics and frame rate</a>. The <a href="#bestiary/CinderHare">3D Bestiary</a> shows the redesigned creatures, including the Cinder Hare’s new leap.</p>
      <aside><b>Playing in a browser?</b> The <a href="play/">Millbrook demo</a> is a separate 50-wave run. You can also <a href="#rescue">play Rescue Bell</a> here. The browser demo never opens your village save.</aside>`,
    league:`
      <p>Open <b>Village Hall → League</b> on iPhone or iPad. Connect to Game Center to browse the standings. Your scores stay private until you choose <b>Join this week</b>.</p>
      ${leagueBoards()}
      <h3>What counts this week?</h3>
      <p>Joining shares your Game Center nickname and scores on the boards currently open. Each board runs for seven days. Check its countdown and join again after it resets. If a board opens later, join from its tab.</p>
      <ul>
        <li><b>Dragonslayer and Defender.</b> Play campaign or Endless after joining. Auto-play and Picture in Picture count. Practice, Dragon Relay and repeated kills on a wave retry don’t add to your total.</li>
        <li><b>Medal Hunt.</b> A medal from a past week can count again. Win on Easy and Normal on one map for two points. Win Normal there again this week and your score stays at two. Across 35 maps and four difficulties, the weekly maximum is 140.</li>
      </ul>
      ${plate("field-league","Connect to Game Center to browse. You can look at all three boards before you decide to join.")}
      <p>Playing on two devices? Game Center keeps the higher weekly score on each board. Restoring a village leaves the decision to join up to you.</p>
      <aside>Choose <b>Settings → Leave this week</b> in League to stop sending scores early. Game Center keeps scores already submitted. You can <a href="#guide/achievements">sync achievements</a> separately.</aside>`,
    achievements:`
      <p>Open <b>Village Hall → League → Achievements</b> to see which goals you’ve met. You can earn all 60 awards offline for a total of 880 points. Milestones your save can verify count too.</p>
      <aside><b>Sync achievements</b> sends your progress to Game Center, even if you skip the weekly boards. Choose <b>Stop syncing</b> to stop future updates. Awards already shared stay on Game Center.</aside>
      <p>Open a chapter to see each badge, goal and point value. For <b>The Long Watch</b>, solve 180 different <a href="#guide/daily">Daily Bell</a> dates. Archive dates count once each. No streak is required.</p>
      ${k==="achievements"?awardBook():""}`,
    relay:`
      <p>Open <b>Maps</b> and tap <b>Village</b> or <b>Relay</b> on a card. The Living Village panel shows which medals and gate decorations you’ve earned. Your earlier victories count.</p>
      ${plate("village-gate","An apple lantern, gold laurel and dragon wings above the gate at Millbrook Hollow.",1056,704)}
      <h3>Earn a Gilded Crest</h3>
      <ul>
        <li><b>Lantern.</b> Win your first medal on the map to light its emblem.</li>
        <li><b>Laurel.</b> Earn all four medals on that map, one each for Easy, Normal, Hard and Insane.</li>
        <li><b>Wings.</b> Win Dragon Relay at this gate.</li>
      </ul>
      <p>With all four medals and a Relay win on the same map, its card gains a Gilded Crest and a checked <b>Complete</b> label. You can still return to your saved wave or try another flight order.</p>
      ${plate("field-crest","Millbrook Hollow wears a Gilded Crest and a Complete badge. Honeyglass Vale still needs two medals.")}
      <h3>Survive three flights</h3>
      <p>Clear <a href="#guide/endless">Endless wave 500</a> on any map. Dragon Relay opens wherever you’ve lit a lantern. Choose three different dragons in flight order. Northstar and level 20 Stewcules defend the gate for all three fights.</p>
      ${plate("field-relay","The Black Dragon flies first, then White and Gold. Tap a selected dragon to change the order.")}
      <p>Each dragon takes 24 seconds to cross, plus any time pinned. Fire <b>Constellation</b> early. Its five shots take 36 seconds to recharge. Save <b>Swamp Stomp</b> for the toughest flight to take off 40% of the dragon’s maximum health and pin it for three seconds.</p>
      <p>Cooldowns carry over and freeze between flights. Tap <b>Next dragon</b> when you’re ready. One breach ends the Relay. Retry all three or return to the Hall. Your regular defense, gold, XP and free retry stay intact.</p>`,
    tutorial:`
      <aside>A new village opens at the mill bridge. Choose <b>Start tutorial</b>, <b>Browse lessons</b> or <b>Skip for now</b>. Moving an existing village? Choose <a href="#guide/transfer">Restore a save</a>.</aside>
      ${plate("Training-Bridge","Move the Bell Tower until its circle covers the bridge. Build spends training gold.",2622,1206)}
      <h3>From a first tower to a Mega</h3>
      <ol>
        <li><b>Hold the mill bridge.</b> Place a Bell Tower and a Beacon. Watch the bell break the shield, then let the beam finish the wave.</li>
        <li><b>Choose a path.</b> Give a level 3 Beacon a new role. Try Sky Mirror against flyers, Noon Tower against armor or Signal House beside an ally.</li>
        <li><b>Merge three towers.</b> Bring each of the three paths to level 5. Pick a legal spot for the new Daystar, including a spot one of the three already holds.</li>
        <li><b>Forge a Mega.</b> Combine three Daystars into Dawnspire. Aim down a straight road so one beam can catch the whole line.</li>
      </ol>
      ${plate("Training-Forge","Three Daystars are ready. The forge uses 10,000 training gold to create Dawnspire.",2622,1206)}
      <h3>Pick up any lesson</h3>
      <p>Open <b>Tutorial</b> in the Village Hall or from Settings during a battle. The 25 lessons cover first steps, tactics, forging, village progress and play modes. Turn the pages of the tower, Mega and hero galleries or repeat any exercise. Your battle and campaign gold stay where you left them.</p>
      ${plate("Lessons","Five chapters keep track of completed lessons. Choose any topic to revisit it.",2622,1206)}`,
    synergy:`
      <aside>Select a support tower and open <b>Synergy</b>. Choose a row to inspect that ally on the battlefield.</aside>
      <h3>Try this with a Clockfinch</h3>
      <p>Raise a Beacon to level 5 and use its ability. Move a <a href="#tower/Clockfinch">Clockfinch</a> preview along the road. The count above <b>Build</b> tells you when the Beacon is in reach. Try moving closer to a second level 5 attacker.</p>
      ${plate("Partner-Preview","Before you spend 300 gold, the Clockfinch preview counts eligible level 5 powers in reach.",2622,1206)}
      <p>Once built, open <b>Synergy</b>. Check which ally is pinned, how many seconds it saved and how long it has left. Every Clockfinch helping the same ally shares one limit of <b>25% per cast</b>.</p>
      ${plate("Partners","This Clockfinch helps the Beacon. Dragonvault earns gold by wave, so its income never speeds up.",2622,1206)}
      <aside><b>Can Clockfinch boost gold?</b> Crown Treasury and Dragonvault pay by wave. Clockfinch changes ability timers only. It also skips Megas, other Clockfinches and towers below level 5.</aside>
      <h3>Read the rest of your defense</h3>
      <ul>
        <li><a href="#tower/SpiritTotem">Spirit Totem</a> shows what each ally actually gains after overlapping bonuses reach their limits. Check both traveling masks on <a href="#tower/SpiritTotem/Mega">Worldheart</a>.</li>
        <li><a href="#tower/Lilywell">Lilywell</a> shows which water towers can join and when its pools are full. Its placement preview helps you find a spot in reach.</li>
        <li>Check the support paths of <a href="#tower/BellTower">Bell Tower</a>, <a href="#tower/Frostwell">Frostwell</a>, <a href="#tower/OrchardHive">Orchard Hive</a> and <a href="#tower/Beacon">Beacon</a> to see which effects are active.</li>
      </ul>`,
    daily:`
      <aside>Open <b>Rescue Bell</b> in the Village Hall to play the daily challenge. The guide shows today’s position. You can play the <a href="#rescue">five original trials</a> here in your browser.</aside>
      ${dailyCard()}
      <h3>One move to save the gate</h3>
      <p>Watch the original defense first. Find the exact stretch of road where it fails. Your one move might change a tower’s priority, pin a Royal Salute shell, send the Dawn mask to an ally or place Hungry Grimoire.</p>
      ${plate("Daily-Dawn","In The Queen’s Guard, four allies can carry Dawn. You have a single heart left.",2622,1206)}
      <p>Choose a move and test it. A hint or a failed attempt costs the first-try mark. You can keep trying for the win. These challenges leave your campaign and free retry alone. Use <b>Copy challenge</b> to invite a friend or <b>Copy result</b> to share your score without the solution.</p>
      ${plate("Daily-Artillery","A Shot Through Glass gives you one shell landing spot to pin. Watch the original before choosing a bend.",2622,1206)}
      <h3>A new bell at midnight UTC</h3>
      <p>Everyone gets the same challenge on a 56-day rotation. Solve today’s before midnight UTC to grow your streak. Open <b>Archive</b> to revisit the previous 55 days. An archive win counts toward that puzzle, while only today’s win advances the streak.</p>
      ${plate("Daily-Bell","The Daily Bell sits above the five original trials. Archive opens past challenges.",2622,1206)}`,
    transfer:`
      <aside>Village Defender saves locally by default. In the Village Hall open <b>Settings → Backups</b>. On the welcome screen, choose <b>Restore a save</b>.</aside>
      ${plate("Transfer","Use iCloud, keep a local snapshot or move your entire village by file.",1560,878)}
      <h3>Take your village to another Apple device</h3>
      <ol>
        <li><b>Start on the device you play on.</b> Choose <b>Export village</b> and keep a copy outside the app. For automatic backups, sign in to the same Apple Account on both devices and enable iCloud Drive.</li>
        <li>Choose <b>Turn on iCloud &amp; compare</b> on the original device first. If there is no iCloud village, this sends yours. Once connected, the game backs up after a quiet moment in the Hall or while paused. Choose <b>Check iCloud now</b> before switching.</li>
        <li><b>On the new device</b>, turn on iCloud and compare. Check the level or Prestige, map count, current wave and save date. If the correct village is missing, cancel and check the original device.</li>
        <li>Choose <b>Use iCloud save</b> to bring the whole village over. Open a saved map and verify your progress before erasing anything on the old device.</li>
      </ol>
      ${plate("Compare","Check both villages together. In this example, the level 114 village is in iCloud.",1560,878)}
      <h3>When both devices have played</h3>
      <p>Compare <b>This device</b> with <b>iCloud village</b>. A new level 1 village can have the more recent date. Check the level, saved maps and wave before choosing. If you see <b>Next iCloud copy</b>, inspect each version.</p>
      <ul>
        <li>If the village you want is on this device, choose <b>Keep this device</b>, then <b>Replace iCloud copy</b>.</li>
        <li>If the village you want is in iCloud, choose <b>Use iCloud save</b>. This replaces all maps on this device together.</li>
        <li>If you’re unsure, choose <b>Cancel</b>. Both villages stay as they are.</li>
      </ul>
      <p>After a restore, <b>Undo restore</b> lets you review the village you replaced.</p>
      <h3>Move by file or undo a restore</h3>
      <p>Choose <b>Export village</b> on the original device. Move that JSON file with Files, Finder or AirDrop. Choose <b>Import village</b> on the destination, review the summary and confirm <b>Restore village</b>. This also works without iCloud.</p>
      <p><b>Save local copy</b> keeps a snapshot inside the app. Each restore replaces the last undo copy. A file or undo restore turns off iCloud on that device until you reconnect.</p>
      <aside>Autosaves keep a previous copy and pair the current battle with its other maps. If the newest checkpoint is damaged, the game looks for an earlier one. Export a file before removing the app. The browser demo stays separate.</aside>`,
    openings:`
      <p>Try these on Normal with 520 gold, no hero and no village or mastery bonuses. The results below are from the first five waves of each opening.</p>
      <h3><a href="#map/Orchard">Millbrook Hollow</a></h3>
      ${plate("Opening-Hollow","Galewing covers the bridge. Quillworks waits by the gate.",1660,783)}
      <p>Put <a href="#tower/Galewing">Galewing</a> at the left end of the central bridge and <a href="#tower/Quillworks">Quillworks</a> near the gate. Its default patch covers the final stretch. This leaves 40 gold.</p>
      <p>After wave 4, spend 160 of your 260 gold on <a href="#tower/MoonLantern">Hungry Grimoire</a> behind Galewing to reveal hidden runners. In the browser demo, use Moon Lantern here. Both return curves finished wave 5 at 100 health in the demo.</p>
      ${plate("Return-Paths","Compare the two return curves before you flip Galewing.",1600,1120)}
      <h3><a href="#map/GlassCaldera">Glass Caldera</a></h3>
      ${plate("Opening-Caldera","Lilywell supplies the Pearl Mortar on the inside bend.",1660,783)}
      <p>Place <a href="#tower/Lilywell">Lilywell</a> inside the lower turn. Build a <a href="#tower/PearlMortar">Pearl Mortar</a> on the dry spot just to its left. The pair finished wave 5 at full health with 320 gold remaining. Plan space for an air attacker before facing Ashwing.</p>`,
    timing:`
      <p>Check the <a href="#guide/synergy">partner preview</a> to see how many allies a Clockfinch or Lilywell can reach before you spend gold.</p>
      <p>Follow the arrows from each entrance to the gate. Look for a bend where one tower can cover two stretches of road. Use the circular preview to check reach before spending gold.</p>
      <p>On iPhone or iPad, drag from the tower list. The base floats above your finger and moves closer near the screen edges. Green stretches show which parts of the road the tower can reach.</p>
      ${plate("Placement","Check how much of the bend falls inside the Beacon’s range before you tap Build.")}
      <p><b>Placement assist</b> finds a nearby valid spot if your drag just misses. Tap the ground for exact placement. Only <b>Build</b> spends gold. You can turn assist off in <a href="#guide/settings">Settings</a>.</p>
      <h3>Pick a site</h3>
      <ul>
        <li><b>Dry ground.</b> Keep the foundation off the path and clear of landmarks. Heroes also need dry ground.</li>
        <li><b>Water.</b> Tide Mill, Reef Choir and Pearl Mortar need enough water for their whole base. <a href="#tower/Lilywell">Lilywell</a> can supply an eligible dry spot. Choose <b>Water guests</b> to inspect the link.</li>
        <li><b>Crossings.</b> Plasma Portal, Rune Gate and Silkspan stretch over the road. Place both posts on dry land.</li>
      </ul>
      <h3>Move the view</h3>
      <p>Drag the map when the preview is closed. Pinch or use two fingers during placement. The frame beside the house returns to the overview. Collapse the Towers list for more room. Use <b>Edit picks</b> to put six favorites at the top on every map.</p>
      <h3>Give orders</h3>
      <p>Pause to place, upgrade, sell or queue a power. Queued powers fire before enemies move again. Inspect a tower to change targeting or switch its power between Auto and manual. A sale returns 75% of the actual cost, rounded down.</p>
      <p><b>Auto-play</b> moves straight to the next wave. Switch it off for planning time after the current wave. Boss introductions, rewards and tactical pause still wait for you.</p>`,
    scouting:`
      <p>While planning, tap the incoming portraits at the top of the battlefield. Choose an enemy in <b>Wave preview</b> to see its count, the roads it will take and a defense tip.</p>
      ${plate("Scouting","On Twin Causeways, both Gale Moths take the upper bridge. Put an air tower within reach of that road.")}
      <h3>Read a wave</h3>
      <p>Try wave 6 of <a href="#map/Orchard">Millbrook Hollow</a> on Normal in <a href="#guide/practice">Practice</a>. Expect 14 Thorn Beetles, six Cinder Hares, three Burr Pods and two Gale Moths. Can the same tower catch both the hares and the moths?</p>
      <h3>Inspect an enemy</h3>
      <p>Once the wave starts, pause and tap a creature on the road. Check its remaining health, armor and gate damage. Tap <b>Back to towers</b> to change your defense before resuming.</p>
      ${plate("Inspect","A paused Gale Moth shows its health, flying trait and damage at the gate.")}
      ${link("bestiary/GaleMoth","Study the Gale Moth in 3D")}`,
    practice:`
      <p>Choose <b>Practice</b> in the Village Hall, then a map and difficulty. Try any hero or tower for free. The first three copies of each tower family arrive at level 5 on different paths, ready for a <a href="#guide/merges">merge</a>.</p>
      ${plate("Practice","Pick wave gives you a number pad, a shortcut to the finale and a choice of individual enemies.")}
      <ol>
        <li>Tap <b>Pick wave</b> beside the heart. Enter a number from 1 to 1,000,000 or tap <b>Finale</b>.</li>
        <li>Choose <b>Full wave</b> for the whole group. To study one runner, choose <a href="#bestiary/CinderHare">Cinder Hare</a> and tap <b>Set up Cinder Hare</b>. Dragons use their milestone waves.</li>
        <li>Start the wave. Try a Frostwell on the bend, then pause to inspect the hare mid-leap.</li>
      </ol>
      <aside>Changing waves while planning keeps the current setup. During combat, it restores the setup from the start of that wave. Practice leaves your campaign saves, XP, medals and records alone.</aside>`,
    stats:`
      <p>Tap <b>Stats</b> below the tower list or <b>Battle statistics</b> on the results screen. Choose a column to rank tower families. Totals include towers you sold.</p>
      ${plate("Stats","Tap a column heading to find your biggest damage dealer or the family that saved the gate most often.")}
      <ul>
        <li><b>Damage</b> counts health removed. <b>Defeats</b> counts finishing blows.</li>
        <li><b>Assists</b> credit each other contributing family once per defeat, even if several copies helped.</li>
        <li><b>Gate saves</b> count defeats in the last 10% of a route. A tower near the gate can save a run with very little total damage.</li>
        <li><b>Gold made</b> shows how much each family added to your funds.</li>
      </ul>
      <p>Older saves retain recorded totals. Assists and contributions from towers sold before tracking began may be missing.</p>`,
    rescue:`
      <p>The <a href="#guide/daily">Daily Bell</a> brings a new puzzle at midnight UTC.</p>
      <p>One tower. One new targeting priority. Each of the <a href="#rescue">five trials</a> has exactly one winning order. Start with <a href="#rescue/crossing">The Last Crossing</a> or try the four roads of <a href="#rescue/nightwatch">Night Watch</a>.</p>
      ${plate("Rescue","Night Watch at Starfall Keep. Which tower should change its orders before wave 28?",1760,812)}
      <ol>
        <li>Watch the original defense to see where it fails. Pick a tower, change its priority and choose <b>Test order</b>.</li>
        <li>Switch between <b>Original</b> and <b>Your order</b> at the same instant to see who gets through.</li>
        <li>For a first-try mark, solve it without a hint, a failed order or a pasted answer. The browser and the app keep separate scorecards.</li>
      </ol>
      <h3>Rescue your own battle</h3>
      <p>After a loss on iOS, Rescue Bell checks the defense you had at the start of the wave. If one order can save it, try that change on a copy. Your campaign and your free retry stay intact.</p>
      <p>Choose <b>Copy trial</b> to send a friend your layout and the simulated results. They can solve it in a browser and send back <b>Copy answer</b>. Open the same rescue in the game and tap <b>Paste</b> to replay their order.</p>
      ${link("rescue","Play all five trials")}`,
    recruit:`
      <p>At the start of a map, choose one hero or <b>No hero</b>. Holy Priest, Null and Stewcules are always available. Set aside enough gold to deploy your hero on dry ground. The Hero Lodge cuts deployment costs by 10 gold per rank.</p>
      <aside>On iPhone or iPad, tap <b>Field Guide</b> in the Village Hall to open this handbook. Return to the game to pick up where you left off.</aside>
      <h3>Check your progress</h3>
      <p>Select <b>View unlock</b> on a locked portrait. Your village keeps these counters across maps and runs. A new recruit is available when you next choose a hero.</p>
      <p>Updating an older village? Your medals, earned Black Dragon outfits and recorded defeats in saved battles count toward recruitment. Earlier builds didn’t track each dragon color, so some past victories may be missing.</p>
      ${table(["Hero","Recruitment goal"],heroes.filter(h=>h.unlock).map(h=>[`<a href="#heroes/${h.id}">${h.name}</a>`,h.unlock]))}
      <p>Hunting dragons for Vorrak? The Black Dragon arrives at wave 100. Each following hundred brings a new color, ending with Gold at wave 500. Defeat Black with <a href="#heroes/Stewcules">Stewcules</a> on the field to earn Storm Guardian.</p>
      ${link("bestiary/Dragon","Study the five dragons")}
      <h3>Learn the powers</h3>
      <p>Each full wave after deployment gives 100 XP. Your hero gains a skill at level 3, an ultimate at level 10 and a final upgrade at level 20. Open the hero panel to aim powers, set Auto where available, or assign passengers and workers.</p>
      <p>In Practice you can try every hero for free and switch between all four milestones. Practice earns no recruitment progress.</p>
      ${link("heroes","Compare all seven heroes")}`,
    merges:`
      <p>Build one family three times. At level 3 give each copy a different path. At level 5 each gains its own power. Inspect any path in the <a href="#towers">tower collection</a> to see how much gold to save.</p>
      ${plate("Upgrade-Paths","Twelve paths for Clockfinch, Lilywell, Quillworks and Galewing.",1660,1183)}
      <h3>Merge three level 5 towers</h3>
      <p>Select one copy and tap <b>Merge</b>. Check one tower from each path. Pick <b>Choose location</b> and tap a free site or reuse a contributor’s base. Confirm the merge for 1,500 gold before discounts. The new tower keeps the longest remaining cooldown and starts its ultimate on Auto.</p>
      ${plate("Merges","The merged forms of the four new families alongside Dragonvault.",1860,665)}
      <h3>Forge a Mega</h3>
      <p>Combine three merges of the same family, nine original towers in all. Choose <b>Mega</b>, confirm the three contributors, choose a location and tap <b>Forge</b>. The forge costs another 10,000 gold.</p>
      ${table(["Family","Mega","Power"],towers.filter(t=>t.mega).map(t=>[t.name,`<a href="#tower/${t.id}/Mega">${t.mega.name}</a>`,t.mega.ability]))}
      <aside>In Practice, choose <b>Use a merged copy</b> while previewing each contributor. Place three, then forge for free.</aside>
      <h3>Move Worldheart’s masks</h3>
      <p>Forge three Solar Idols into <a href="#tower/SpiritTotem/Mega">Worldheart Totem</a>. Dawn and Dusk seek out two well-spaced attackers. Between waves, tap a mask and a highlighted tower to move it for free. Tap the other host to swap masks or <b>Recall</b> to bring one home.</p>
      <h3>Quick Megas</h3>
      <p>You earn a permanent favorite slot every ten <a href="#guide/prestige">prestige levels</a> from 10 through 60. Open <b>Megas → Pin a Mega</b> in battle or <b>Quick Megas</b> in Sky Gardens. Pick a family and tap <b>Done</b>.</p>
      <p>Tap or drag a favorite and check the price before you <b>Forge</b>. Use it as often as you like. Each placement costs the full recipe of nine level 5 towers, three merges and the forge, with any remaining discounts. Cancel a preview for free.</p>`,
    treasury:`
      <p>Build a <a href="#tower/CrownTreasury">Crown Treasury</a> for 340 gold on dry ground. Each bank pays separately after a full wave. A vault placed during combat or tactical pause starts earning on the next wave.</p>
      <p>Level 1 earns 30 gold, level 2 earns 45. At level 3, decide whether you prefer steady income, savings interest or tolls. These base payouts exclude boosts and mastery.</p>
      ${table(["Path","Level 3","Level 4","Level 5"],[["Royal Mint","65","90","120"],["Interest Vault","45 + 3%","45 + 5%","45 + 8%"],["Toll House","45 + 1 per foe","45 + 2 per foe","45 + 3 per foe"]])}
      <p>Interest uses up to 1,500 gold held at wave clear, before any bank pays. A Toll House counts the first 40 different enemies in reach. At level 5, Double Shift adds 60 gold, Compound doubles interest, and Market Day doubles tolls.</p>
      <h3>From Grand Reserve to Dragonvault</h3>
      <p><a href="#tower/CrownTreasury/Crown">Grand Reserve</a> combines the three incomes. Royal Dividend doubles the payout. Forge three Reserves and spend 10,000 gold to wake <a href="#tower/CrownTreasury/Mega">Dragonvault</a>.</p>
      ${plate("Dragonvault","Three emeralds above the bank mark a full hoard.",740,740)}
      <p>Dragonvault pays three Royal Dividends each wave and earns one emerald per full wave. Select <b>Collect</b> for 400, 1,000 or 1,800 extra gold at one, two or three gems. Auto waits for all three.</p>${play("bank","Watch a payout")}`,
    mastery:`
      <p>Open <b>Towers</b> in the Hall. Pick a family, a path and a rank. Switch between <b>Current</b> and <b>Preview</b> to compare a single enemy with a pack. Support towers train beside a Beacon.</p>
      <h3>Where the XP goes</h3>
      <p>Defeats pay 6 XP, assists pay 3 and bosses pay five times as much. Each qualifying Crown Treasury payout earns 12 XP per contributing vault. The three paths split credit evenly until level 3. From then on, XP goes to the chosen path.</p>
      <p>Each of the ${towers.length*3} paths has its own balance, shared across maps and copies. Merged attacks keep earning on their original paths. A merged Plasma Portal splits each crossing between the three.</p>
      <h3>Learn a rank</h3>
      <p>Tap <b>Learn</b> to spend 90, then 270, then 600 path XP. The permanent bonuses apply once a tower specializes. In-battle upgrades still cost gold.</p>
      <aside>For a support experiment, place <a href="#tower/SpiritTotem">Spirit Totem</a> near an attacker. Its range boosts stack up to 100%, speed and damage up to 75% each. Select the attacker to see which bonuses are active.</aside>`,
    village:`
      <p>You start with ${towers.filter(t=>!t.unlock).length} tower families. After waves 10 and 20, and after the final boss briefing, pick an unlock until all nine remaining families are yours. The choice is permanent across campaigns.</p>
      ${plate("VillageHall","The village at level 400. Tap the selected district below the island to see its upgrades.",1920,886)}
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
      ])}
      ${link("guide/prestige","See what opens at level 400")}`,
    prestige:`
      <p>Tap <b>Sky Gardens</b> below the island in the Village Hall to visit the observatory at twilight. You can preview it at any level. Tap the selected district again to open its upgrades.</p>
      ${gardenView()}
      <h3>When to prestige</h3>
      <p>Reach village level 400, claim the Workshop, Watchtower and Shrine, and fill all 40 <a href="#guide/village">village ranks</a>. Open Sky Gardens and choose <b>Prestige</b> when you’re ready.</p>
      <aside><b>Prestige is permanent.</b> You keep your level 400 village, bonuses, heroes, medals, tower mastery and saved battles. New village XP goes to the gardens, starting at prestige level 1.</aside>
      <h3>Five buildings, four ranks each</h3>
      <p>Every tenth prestige level gives you one upgrade. Each rank changes the scenery and adds the following bonus to new campaign runs.</p>
      <ul class="sky-ranks">${skyBuildings.map(([id,name,bonus])=>`<li>${portrait(id)}<div><b>${name}</b>${bonus}</div></li>`).join("")}</ul>
      <p>Active battles and their retries keep their original bonuses. You can change the view in the Hall without changing those bonuses. Practice and Rescue Bell keep their own rules.</p>
      <p>Prestige 10 through 60 also gives you one <a href="#guide/merges">Quick Mega</a> favorite every ten levels. These slots cost no garden points.</p>
      <h3>The climb to level 200</h3>
      <p>The first level costs 1,000 XP. The price rises by 500 XP every 40 levels, up to 3,000 XP per level. Reaching level 200 takes 397,000 XP and gives you all 20 ranks.</p>
      ${plate("Prestige","Fully upgraded Sky Gardens. The last rank brings the Sky Orchard harvest to 60 gold every fifth wave.",1920,886)}
      ${play("sky-gardens","Watch the village transform")}`,
    endless:`
      <p>All four map tiers are open from the start. The tier describes the layout. The difficulty you choose separately sets wave count, enemy strength and starting gold.</p>
      ${table(["Difficulty","Waves","Gold","Early bosses"],[["Easy",30,700,"None"],["Normal",50,520,"None"],["Hard",70,460,"15"],["Insane",100,400,"10 and 20"]])}
      <p>Hard adds a reinforcement eight seconds into the final fight. Insane adds another at sixteen seconds. On Insane the regional finale comes at wave 90, followed by the Black Dragon at 100. A boss that reaches the gate ends the attempt.</p>
      ${plate("Wave-30","Several towers cover the bridge in Millbrook Hollow at wave 30.",1660,830)}
      <h3>Beyond victory</h3>
      <p>Choose <b>Play Endless</b> to keep your defense, health, gold, cooldowns and any unused retry. The bridge resumes at wave 2. Campaigns continue at 31, 51, 71 or 101. A boss returns every tenth wave from wave 40, or 30 on the bridge.</p>
      <p>At waves 100, 200, 300, 400 and 500, one dragon takes the entire road. Each color adds a layer of armor. Keep air defense ready and overlap your ground attacks at landing spots. The boss rotation resumes at wave 510.</p>
      ${plate("gold-flight","A Gold Dragon approaches the mill bridge.",1440,810)}
      <p>Once you clear wave 500, try <a href="#guide/relay">Dragon Relay</a> on any map with a medal.</p>
      ${link("bestiary/Dragon","Study the five dragons")}`,
    settings:`
      <p>From the Hall, open <a href="#guide/transfer">Backups</a> to move a village. During battle, you can reopen the <a href="#guide/tutorial">tutorial</a>.</p>
      <p>Open <b>Settings</b> in the Village Hall or pause a campaign. Your choices apply across maps.</p>
      <h3>Watch Mode</h3>
      <p>On a supported iPhone or iPad, open <b>Watch Mode</b> and turn on <b>Picture in Picture</b>. It starts off. Resume combat with <b>Auto-play</b> on and close any open panels. The small map beside Auto-play is a preview. When <b>Swipe Home</b> appears, go Home or switch apps to start PiP. If PiP can’t open, the game pauses.</p>
      ${plate("Watch","Watch Mode follows the fight and keeps health, wave, gold and speed in view.",960,540)}
      <p>Choose when to pause. By default, the battle stops at 10 HP or less, before a fatal hit, before a boss or dragon and at a tower unlock. <b>Choose later</b> saves your tower picks until you return. <b>Allow defeat</b> lets a fatal hit land.</p>
      <p>Swipe back into the game or tap <b>Restore Full Screen</b> to continue at the same speed. If you pause in PiP, close it with <b>×</b> or reach a Watch Mode stop, the battle stays paused. Turn on <b>Reduced effects</b> for a steady view of the whole map.</p>
      <h3>Sound, controls & display</h3>
      ${plate("Settings","Set music and sound effects independently, from silent to full volume.")}
      <ul>
        <li><b>Placement assist</b> looks for valid ground near the end of a drag. Tap to choose an exact spot with either setting.</li>
        <li>Toggle <b>Haptics</b> and <b>Reduced effects</b> separately.</li>
        <li><b>Battery</b> caps rendering at 30 fps. Choose 60 fps for a higher cap, or <b>Adaptive</b> to use the display’s refresh rate when combat runs smoothly. Battle speed stays the same.</li>
      </ul>
      ${link("guide/timing","Practice tower placement")}`,
    saves:`
      <aside>Changing devices? See the <a href="#guide/transfer">backup and transfer guide</a> for iCloud, export, import and undo.</aside>
      <p>In <b>Maps</b>, star any battlefield to add it to <b>Favorites</b>. Browse all tiers or pick one, then filter by <b>Active saves</b>, <b>Unfinished</b>, <b>Missing medals</b> or <b>Favorites</b>.</p>
      ${plate("Maps","Favorites keeps the maps you’ve starred together across tiers.")}
      <p>Tap <b>Village</b> or <b>Relay</b> on a card to see which <a href="#guide/relay">Gilded Crest</a> goals remain.</p>
      <p>Tap the house to pause and return to the Hall. Each of the 35 maps holds one local battle, including its Endless continuation. Choose a saved card and tap <b>Continue</b> to return in tactical pause.</p>
      <h3>Retry a wave</h3>
      <p>Once per battle, a free retry restores the start of a failed wave. Only village XP beyond the previous attempt’s total for that wave is added. Your retry carries into Endless if you still have it.</p>
      <p>Tap <b>Battle statistics</b> to check what went wrong. If <a href="#guide/rescue">Rescue Bell</a> finds a way through with one order, you can test that move on a copy before spending your retry.</p>
      <h3>Change a hero or difficulty</h3>
      <p>Choose <b>Restart</b> on the saved card. Pick the new settings, then choose <b>Replace save &amp; start</b> to replace just that battle. <b>Keep save</b> cancels. Medals, permanent progress and other maps stay with your village.</p>
      <p>Each map tracks medals and the best completed Endless wave separately for each difficulty. Earlier 30-wave saves keep Classic timing until restarted.</p>
      ${link("maps","Find your next map")}`
  };
  const order=Object.keys(chapters),next=order[order.indexOf(k)+1];
  return `<section class="wrap content guide">
    ${heading("Player handbook","Field guide","Start at the mill bridge or choose the part of the game you want to learn.")}
    <div class="pages">
      <button class="chapter-toggle" aria-expanded="false" aria-controls="chapters">${icon("book")} All ${order.length} chapters ${icon("arrow")}</button>
      <nav id="chapters" aria-label="Guide chapters">${Object.entries(chapters).map(([key,title],i)=>`<a href="#guide/${key}" ${key===k?'aria-current="page"':""}><small>${String(i+1).padStart(2,"0")}</small>${title}</a>`).join("")}</nav>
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
    ]},
  {id:"Stewcules",name:"Stewcules",price:360,role:"Crowd control",intro:"Guard a tight bend with his tongue. Switch Swamp Stomp to manual when a boss is due and let the smaller enemies fill the roads before he lands.",
    powers:[
      ["1","Tongue Whip","Snap at a nearby ground enemy. Every third strike hits twice as hard and splashes nearby ground troops."],
      ["3","Tongue Toss","Grab the lead enemy and fling it back along its road. Bosses take a heavy uppercut instead."],
      ["10","Swamp Stomp","Clear every regular enemy on the map and take 40% of each boss and dragon’s maximum health. Recharges in 90 seconds."],
      ["20","Down to Earth","Swamp Stomp also pins surviving bosses and dragons to the ground for three seconds."]
    ]},
  {id:"Vorrak",name:"Vorrak",price:400,role:"Armor breaker",intro:"Save Blood Hunt for an armored target on a road your towers can’t reach. Mark it just before it lands so your ground towers can join the fight.",
    unlock:"Defeat five dragons of each color across your runs. Track Black, Red, Blue, White and Gold separately.",
    powers:[
      ["1","Ravenous Maw","Each bite strips one layer of armor."],
      ["3","Blood Hunt","Mark a foe anywhere. Vorrak breaks its ward, reveals it and hunts for six seconds. Each bite quickens the next."],
      ["10","Wrath of the Five","Strip armor and wards, breathe fire, chain lightning across the map, freeze the wave and strike in a burst of gold."],
      ["20","Apex Predator","At 25% health or less, a bite finishes a regular enemy and hits a boss or dragon for 2.5 times the usual damage."]
    ]},
  {id:"Barnaby",name:"Barnaby",price:380,role:"Mobile artillery",intro:"Board a short-range tower and pick a crowded road. Its original site stays reserved, so you can send it back when the pack thins.",
    unlock:"Defeat the Tide Regent on five different maps. A Three Crowns encounter counts for its map.",
    powers:[
      ["1","Crushing Claws","Pin a ground target with one pincer and slam the other into nearby ground troops."],
      ["3","All Aboard","Tap Board, then choose an eligible land tower. It fires from the shell. Tap the passenger to return it to its site."],
      ["10","March of the Citadel","Choose a road. Barnaby fires three cannon volleys as he marches into the wave with his passenger."],
      ["20","Grand Caravan","A second berth opens on the shell. Both towers can fire on the move."]
    ]},
  {id:"Grimm",name:"Grimm",price:370,role:"Spectral reinforcements",intro:"Let a few troops fall before spending a soul. On maps with several roads, hold the lantern high when two or more lanes start to buckle.",
    unlock:"Defeat 100,000 enemies across campaign and Endless battles. Every tower and hero contributes.",
    powers:[
      ["1","Soul Harvest","Sweep a scythe through the front rank. Every fallen enemy feeds the lantern, which holds up to 12 souls."],
      ["3","Second Life","Spend one soul to raise a fallen enemy as an ally for nine seconds."],
      ["10","Army of the Fallen","Summon three spectral allies on every road. They march against the wave for 12 seconds."],
      ["20","King of Ashes","A weakened copy of a defeated boss can lead the army on the road with the strongest enemy."]
    ]},
  {id:"Beatrix",name:"Queen Beatrix",price:360,role:"Tower support",intro:"Aim along a straight road to sting several enemies. Put the Gold worker on a busy tower early, then move it to your bank before a payout.",
    unlock:"Earn all four Honeyglass Vale medals. Win on Easy, Normal, Hard and Insane in any order.",
    powers:[
      ["1","Royal Sting","A piercing sting travels down the line and poisons enemies for two seconds."],
      ["3","Worker Bees","Assign workers for 25% faster attacks, 20% more reach, or an extra gold per kill. The Gold worker boosts bank payouts by 20%."],
      ["10","Release the Hive","The workers leave their posts for eight seconds to swarm the strongest foe. Their tower bonuses pause."],
      ["20","Eternal Colony","Keep every assigned tower bonus active while the swarm attacks."]
    ]}
];
function heroPage() {
  return `<section class="wrap content">
    ${heading("Three starters · Four recruits","Heroes","Choose one hero or leave the slot empty. Deploy on dry ground and earn 100 XP per full wave. The prices below are before Hero Lodge discounts.")}
    <nav class="roster" aria-label="Find a hero">${heroes.map(h=>`<a href="#heroes/${h.id}">${portrait(h.id)}<span>${h.name}</span><small>${h.unlock?"Recruit":"Starter"}</small></a>`).join("")}</nav>
    <p class="preview-note">Try all seven heroes for free in Practice on iOS. ${link("guide/recruit","How to recruit")}</p>
    <div class="heroes">${heroes.map(h=>`<article class="hero-card" id="entry-${h.id}">
      <div class="hero-bust">${portrait(h.id,h.name)}
        ${h.id==="Stewcules"?`<div class="skins" role="group" aria-label="Stewcules appearance">
          <button data-skin="Stewcules" aria-pressed="true">Original</button>
          <button data-skin="StormGuardian" aria-pressed="false">Storm Guardian</button>
        </div>`:""}</div>
      <div>${label((h.unlock?"Recruit":"Starter")+" · "+h.role)}<h2>${h.name}</h2>${money(h.price)}
      <p>${h.intro}</p>
      ${h.unlock?`<p class="recruit"><b>Recruit ${h.name}</b> ${h.unlock}</p>`:h.id==="Stewcules"?'<p class="recruit"><b>Storm Guardian</b> Defeat the Black Dragon with Stewcules deployed to earn his blue appearance.</p>':""}
      <dl>${h.powers.map(([level,name,text])=>`<dt><span>Lv ${level}</span>${name}</dt><dd>${text}</dd>`).join("")}</dl></div>
    </article>`).join("")}</div>
    <div class="field-notes"><div>${label("Practice")}<p>Try any hero for free at levels 1, 3, 10 and 20. Practice leaves your saves and recruitment progress alone.</p>${link("guide/recruit","Read the recruitment guide")}</div>
    <div>${label("Hero handbook")}<p>Find each hero’s unlock requirements, base cost and abilities in one illustrated guide.</p><a class="text-link" href="books/Village-Defender-Champions.pdf">Champions of Millbrook · PDF ${icon("launch")}</a></div></div></section>`;
}
function library() {
  const videos = [
    ["Battery","0:16","Follow the Cyclops’s spear and the goblin’s shell across the mill bridge."],
    ["Grimoire","0:10","A bat bites and vanishes. The next spirit flies from the book."],
    ["SpiritChorus","0:12","Dawn and Dusk bring distant defenders into the shrine’s fight."],
    ["Eclipse","0:09","Follow the shadow hand as Stolen Noon winds a wave back."],
    ["sky-gardens","0:15","Watch the river village give way to the observatory, then see all five terraces in bloom."],
    ["the-last-bell","1:12","The village at dusk, from the first warning to the dragon’s arrival."],
    ["five-towers","0:40","Five close encounters, from Dragonvault’s payout to Galewing’s return pass."],
    ["spin","0:08","A studio view of all five designs from every side."],
    ["dragons","0:12","Five milestone encounters, from wave 100 to wave 500."],
    ["null-and-iris","0:11","A hero and an Arcane tower turn a packed road against itself."],
    ["bank","0:11","Watch the vault open and compare payouts in battle."]
  ];
  const books=[
    ["Champions","Champions of Millbrook","8 pages · 5.3 MB","Hero guide","A profile for every hero, with unlock requirements, deployment costs and abilities at levels 1, 3, 10 and 20.","Vorrak"],
    ["Five-Towers","Five new towers","17 pages · 46 MB","Tower guide","Five designs, two opening strategies, all twelve new paths and the original art studies.","CrownTreasuryMega"],
    ["Field-Guide","The original field guide","35 pages · 13 MB","Design archive","Early proposals for the campaign, maps and Mega towers. Some of these plans changed during development.","BellTower"],
    ["Heroes","Null & Iris","10 pages · 8 MB","Design archive","An early playtest and hero concepts. In the current roster Null is a hero and Iris belongs to Arcane.","Null"]
  ];
  return `<section class="wrap content library">
    ${heading("Films & illustrated books","The library","Watch the village come to life, study a battle up close or keep a copy of an illustrated guide.")}
    <div class="library-videos">${videos.map(([id,time,desc])=>`<button class="film" data-film="${id}" aria-haspopup="dialog">
      <span class="still"><img src="films/${id}.${id==="the-last-bell"||id==="sky-gardens"?"webp":"jpg"}" alt="" loading="lazy"><span class="play-round">${icon("play")}</span><time>${time}</time></span>
      <strong>${films[id]}</strong><span>${desc}</span></button>`).join("")}</div>
    <div class="section-title"><h2>Illustrated guides</h2>${link("guide","Read online")}</div>
    <div class="books">${books.map(([file,title,size,tag,desc,id])=>`<a class="book-card" href="books/Village-Defender-${file}.pdf">
      <div class="book-cover">${portrait(id)}${icon("book")}</div>
      <div>${label(tag)}<h3>${title}</h3><p>${desc}</p><span>Open PDF ${icon("launch")}</span><small>${size}</small></div>
      </a>`).join("")}</div>
    <h2>From the studio</h2>
    <p>Compare the village and the gardens, then select a scene or a tower to see it full size.</p>
    ${gardenView()}
    <div class="studio">${["Quillworks","Clockfinch","Dragonvault","Lilywell","Galewing"].map(n=>plate(n,n,740,740)).join("")}</div>
    ${plate("Showcase","Quillworks, Clockfinch, Dragonvault, Lilywell and Galewing.",1860,665)}
    <p class="note">The short films use staged encounters and close cameras. Galewing’s pass in Five New Towers plays at half speed. The Sky Gardens film shows build 23. Earlier films and books preserve their original designs.</p>
    </section>`;
}
