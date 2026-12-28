const towers = [
  {
    "id": "Frostwell",
    "name": "Frostwell",
    "price": 180,
    "second": 160,
    "attack": "A spinning ice crystal chills a patch of road. Enemies slow while crossing it.",
    "paths": [
      {
        "name": "Blizzard Citadel",
        "three": "Twin turrets spread frost across a group.",
        "four": "A chilled enemy leaves a second ice patch as it exits.",
        "ability": "Deep freeze",
        "action": "Bring down a storm that briefly freezes chilled enemies.",
        "rule": "Three chilled enemies can be frozen together.",
        "prices": [
          280,
          480,
          800
        ]
      },
      {
        "name": "Glacial Spire",
        "three": "A single tall crystal concentrates cold on one target.",
        "four": "Repeated hits make its shell brittle.",
        "ability": "Shatter",
        "action": "Break the armor on one chilled enemy.",
        "rule": "A chilled enemy still has armor to break.",
        "prices": [
          300,
          444,
          760
        ]
      },
      {
        "name": "Winter Sanctuary",
        "three": "An open pavilion lends frost to the nearest tower.",
        "four": "The frost passes to a second nearby tower.",
        "ability": "Winter blessing",
        "action": "Give every nearby tower a short period of chilling attacks.",
        "rule": "Two nearby towers are attacking enemies they can chill.",
        "prices": [
          260,
          508,
          832
        ]
      }
    ],
    "ultimate": {
      "name": "Winterheart",
      "ability": "Absolute zero",
      "action": "Shatter armor and freeze the pack. Leave frost on the road.",
      "rule": "A group of 3, an armored enemy, a boss or a threat near the gate."
    },
    "school": "Arcane",
    "unlock": false,
    "site": "Dry ground"
  },
  {
    "id": "Beacon",
    "name": "Beacon",
    "price": 220,
    "second": 200,
    "attack": "A sun lens focuses on one enemy. Its beam grows stronger the longer it stays on target.",
    "paths": [
      {
        "name": "Sky Mirror",
        "three": "A tilted mirror can follow airborne targets.",
        "four": "The beam keeps part of its charge when a flyer lands.",
        "ability": "High beam",
        "action": "Follow flyers and keep full charge when switching targets.",
        "rule": "A flyer is crossing the beam’s reach.",
        "prices": [
          236,
          436,
          732
        ]
      },
      {
        "name": "Noon Tower",
        "three": "A narrow lens builds heat against armored enemies.",
        "four": "At peak heat, the beam burns through a shell faster.",
        "ability": "White sun",
        "action": "Start a new beam at peak heat on a chosen target.",
        "rule": "An armored enemy enters range while the beam is below peak heat.",
        "prices": [
          304,
          468,
          784
        ]
      },
      {
        "name": "Signal House",
        "three": "A flag above the lens marks the current target for nearby towers.",
        "four": "The mark lingers when the beam moves on.",
        "ability": "Rally",
        "action": "Call nearby towers to focus on one marked enemy in their reach.",
        "rule": "Two nearby towers can hit the marked enemy.",
        "prices": [
          272,
          448,
          748
        ]
      }
    ],
    "ultimate": {
      "name": "Daystar",
      "ability": "Solar flare",
      "action": "Strip one target’s defenses and focus a searing ray on it.",
      "rule": "A group of 3, an armored enemy, a boss or a threat near the gate."
    },
    "school": "Vanguard",
    "unlock": false,
    "site": "Dry ground",
    "mega": {
      "name": "Dawnspire",
      "ability": "First Light",
      "action": "Lock the lens at full heat. Pierce the line behind the target for 6 seconds.",
      "rule": "A boss or a group comes into range."
    }
  },
  {
    "id": "BellTower",
    "name": "Bell Tower",
    "price": 240,
    "second": 160,
    "attack": "A bronze bell sends expanding rings through nearby enemies and breaks magical shields.",
    "paths": [
      {
        "name": "Grand Belfry",
        "three": "A great bell interrupts a nearby support creature.",
        "four": "Each interruption delays its next support action.",
        "ability": "Grand peal",
        "action": "Silence nearby enemy support abilities for a short time.",
        "rule": "A nearby support enemy starts to heal, shield, or speed up allies.",
        "prices": [
          260,
          440,
          740
        ]
      },
      {
        "name": "Glass Chimes",
        "three": "Crystal chimes turn broken shields into shards.",
        "four": "Shards pierce the next creature behind the shield.",
        "ability": "Resonance",
        "action": "Shatter nearby shields and scatter the fragments through the crowd.",
        "rule": "An active shield protects a group within reach.",
        "prices": [
          300,
          488,
          780
        ]
      },
      {
        "name": "Village Carillon",
        "three": "Small bells pulse in rhythm with nearby towers.",
        "four": "A second bell helps slow towers recover between attacks.",
        "ability": "Festival",
        "action": "Give nearby towers a burst of rapid attacks.",
        "rule": "Two nearby towers are firing into a group.",
        "prices": [
          280,
          472,
          784
        ]
      }
    ],
    "ultimate": {
      "name": "High Carillon",
      "ability": "Great toll",
      "action": "Silence support calls and send a ward-breaking wave.",
      "rule": "A group of 3, an armored enemy, a boss or a threat near the gate."
    },
    "school": "Vanguard",
    "unlock": false,
    "site": "Dry ground"
  },
  {
    "id": "PrismHall",
    "name": "Prism Hall",
    "price": 280,
    "second": 200,
    "attack": "A rotating prism splits one ray among several enemies. Fewer targets get a larger share.",
    "paths": [
      {
        "name": "Crown Lens",
        "three": "A single great prism favors the largest enemy in the group.",
        "four": "Unused rays fold back into the main beam.",
        "ability": "Convergence",
        "action": "Focus every ray on one chosen enemy.",
        "rule": "A boss or heavily armored enemy is sharing the split beam.",
        "prices": [
          320,
          460,
          744
        ]
      },
      {
        "name": "Mirror Gallery",
        "three": "Angled mirrors bounce rays around a bend.",
        "four": "The last reflection can hit a straggler behind the pack.",
        "ability": "Hall of light",
        "action": "Repeat the most recent set of reflected rays in reverse.",
        "rule": "The last reflections can still hit at least two enemies.",
        "prices": [
          268,
          444,
          716
        ]
      },
      {
        "name": "Rainbow Arch",
        "three": "A stained glass arch cycles between heat, cold, and lightning.",
        "four": "Targets struck by two colors glow and take a burst of damage.",
        "ability": "Full spectrum",
        "action": "Send all three colors through the same group.",
        "rule": "Two enemies in the same group already carry two colors.",
        "prices": [
          296,
          480,
          728
        ]
      }
    ],
    "ultimate": {
      "name": "Aurora Hall",
      "ability": "Chromatic dawn",
      "action": "All rays ignite, chill and expose enemies in reach.",
      "rule": "A group of 3, an armored enemy, a boss or a threat near the gate."
    },
    "school": "Arcane",
    "unlock": false,
    "site": "Dry ground"
  },
  {
    "id": "MoonLantern",
    "name": "Hungry Grimoire",
    "price": 160,
    "second": 120,
    "attack": "A bat hunts hidden foes first. It bites and reveals its prey. In the build 32 preview, it vanishes on impact and the next bat comes from the book.",
    "paths": [
      {
        "name": "Soul Seeker",
        "three": "The spirit hunts 25% farther from the book.",
        "four": "A bite reveals its prey for 6.4 seconds.",
        "ability": "All-seeing eye",
        "action": "Reveal hidden enemies on every road at once.",
        "rule": "Revealing a hidden enemy would let a tower hit it now.",
        "prices": [
          240,
          420,
          780
        ]
      },
      {
        "name": "Brood Binder",
        "three": "Each bite reveals nearby enemies too.",
        "four": "A second spirit bites a nearby foe for 60% damage.",
        "ability": "Night hunt",
        "action": "Reveal every Veil Fox in range for 8 seconds.",
        "rule": "A group of Veil Foxes is about to dash.",
        "prices": [
          224,
          404,
          732
        ]
      },
      {
        "name": "Gravebite",
        "three": "A cold bite slows its prey for 1.2 seconds.",
        "four": "Each bite also stops its prey for half a second.",
        "ability": "Hush",
        "action": "Silence and slow all revealed enemies in range.",
        "rule": "A revealed hare or fox is in range.",
        "prices": [
          272,
          448,
          796
        ]
      }
    ],
    "ultimate": {
      "name": "Devourer’s Codex",
      "ability": "Soul feast",
      "action": "Reveal, silence and hold every foe in range as the spirits descend.",
      "rule": "A group of 3, an armored enemy, a boss or a threat near the gate."
    },
    "school": "Support",
    "unlock": false,
    "site": "Dry ground"
  },
  {
    "id": "RuneGate",
    "name": "Rune Gate",
    "price": 220,
    "second": 160,
    "attack": "Span a road with two waystones. Each crossing marks an enemy once. The next allied hit triggers the oldest mark.",
    "paths": [
      {
        "name": "Echo Arch",
        "three": "An inner arch records the hit that triggers each rune.",
        "four": "The stored hit produces a smaller aftershock.",
        "ability": "Echo",
        "action": "Let each active mark trigger twice.",
        "rule": "Two marked enemies are in reach of allied attacks.",
        "prices": [
          292,
          468,
          752
        ]
      },
      {
        "name": "Chain Gate",
        "three": "A braided lintel links the marks on successive enemies.",
        "four": "A triggered mark passes part of the burst to the next linked creature.",
        "ability": "Unravel",
        "action": "Trigger one continuous burst along the marked line.",
        "rule": "Three or more active marks form a chain.",
        "prices": [
          268,
          432,
          736
        ]
      },
      {
        "name": "Seal House",
        "three": "Store unused marks when enemies leave range.",
        "four": "Stored marks strengthen the next heavy enemy’s rune.",
        "ability": "Royal seal",
        "action": "Spend the stored marks on one passing target.",
        "rule": "The gate has stored marks and a heavy enemy is passing through.",
        "prices": [
          244,
          428,
          724
        ]
      }
    ],
    "ultimate": {
      "name": "Elder Seal",
      "ability": "Threefold seal",
      "action": "Mark every enemy in reach. The next three hits each add 68 damage.",
      "rule": "A group of 3, an armored enemy, a boss or a threat near the gate."
    },
    "school": "Support",
    "unlock": false,
    "site": "Road crossing"
  },
  {
    "id": "BriarLodge",
    "name": "Briar Lodge",
    "price": 140,
    "second": 120,
    "attack": "A living vine grabs the leading ground enemy and holds it in place.",
    "paths": [
      {
        "name": "Hedge Maze",
        "three": "A low arch spreads roots across the lane.",
        "four": "Roots jump to the next enemy when a captive escapes.",
        "ability": "Wild hedge",
        "action": "Catch the next group in a thicket.",
        "rule": "Three ground enemies are about to enter the same patch of road.",
        "prices": [
          248,
          476,
          764
        ]
      },
      {
        "name": "Old Oak",
        "three": "A thick trunk wraps a single heavy enemy.",
        "four": "The hold tightens when nearby towers hit its captive.",
        "ability": "Deep roots",
        "action": "Pin one advancing enemy and expose its armor.",
        "rule": "An armored enemy is within reach of a second tower.",
        "prices": [
          224,
          420,
          800
        ]
      },
      {
        "name": "Rose Arbor",
        "three": "A trellis scatters thorns along the road.",
        "four": "A passing enemy carries thorns into its group.",
        "ability": "Full bloom",
        "action": "Burst every carried thorn into a circle of petals.",
        "rule": "At least two enemies carrying thorns are near other enemies.",
        "prices": [
          268,
          508,
          784
        ]
      }
    ],
    "ultimate": {
      "name": "Wildheart",
      "ability": "Thorn forest",
      "action": "Bind the road in thick roots and strike every trapped enemy.",
      "rule": "A group of 3, an armored enemy, a boss or a threat near the gate."
    },
    "school": "Wild",
    "unlock": true,
    "site": "Dry ground"
  },
  {
    "id": "TideMill",
    "name": "Tide Mill",
    "price": 260,
    "second": 240,
    "attack": "A waterwheel sends a surge along the road that pushes ground enemies back.",
    "paths": [
      {
        "name": "Whirlpool Mill",
        "three": "A spiral wheel draws stragglers toward the crossing.",
        "four": "The pool slows enemies that leave it.",
        "ability": "Undertow",
        "action": "Pull a group back toward the crossing.",
        "rule": "At least three ground enemies have passed the crossing within reach.",
        "prices": [
          280,
          448,
          700
        ]
      },
      {
        "name": "Sluice House",
        "three": "Two raised gates send a wave toward each approach.",
        "four": "Each wave leaves a strip of slippery ground.",
        "ability": "Open the gates",
        "action": "Send three alternating surges down the two approaches.",
        "rule": "A group is entering either approach to the mill.",
        "prices": [
          308,
          464,
          728
        ]
      },
      {
        "name": "Mist Garden",
        "three": "A fountain soaks enemies in a fine spray.",
        "four": "Soaked enemies carry a small cloud of spray beyond the mill.",
        "ability": "River fog",
        "action": "Spread cold and lightning between soaked enemies in range.",
        "rule": "A soaked group is near an active frost or lightning tower.",
        "prices": [
          248,
          416,
          692
        ]
      }
    ],
    "ultimate": {
      "name": "Ocean Wheel",
      "ability": "King tide",
      "action": "Wash enemies back on every nearby road and slow them.",
      "rule": "A group of 3, an armored enemy, a boss or a threat near the gate."
    },
    "school": "Wild",
    "unlock": true,
    "site": "Water"
  },
  {
    "id": "OrchardHive",
    "name": "Orchard Hive",
    "price": 260,
    "second": 200,
    "attack": "A swarm of golden bees follows the strongest enemy, adding stings over time.",
    "paths": [
      {
        "name": "Queen’s Court",
        "three": "A crown of wax houses a second group of bees.",
        "four": "Idle bees seek a separate target instead of waiting at the hive.",
        "ability": "Swarm",
        "action": "Send an extra cloud after nearby enemies.",
        "rule": "The hive’s first swarm is busy and another enemy enters range.",
        "prices": [
          312,
          448,
          728
        ]
      },
      {
        "name": "Honey Press",
        "three": "A wooden press drips sticky honey onto the road.",
        "four": "Honey clings to fast runners and cuts their next sprint short.",
        "ability": "Golden flood",
        "action": "Cover a bend in honey that slows every crossing group.",
        "rule": "A sprinting group is approaching the bend.",
        "prices": [
          224,
          408,
          664
        ]
      },
      {
        "name": "Flower Loft",
        "three": "A flowering roof sends bees to carry pollen to nearby towers.",
        "four": "A pollinated tower releases bees on its next hit.",
        "ability": "Spring flight",
        "action": "Send pollen to every tower in reach at once.",
        "rule": "Two nearby towers are attacking without pollen.",
        "prices": [
          264,
          424,
          712
        ]
      }
    ],
    "ultimate": {
      "name": "Royal Apiary",
      "ability": "Golden swarm",
      "action": "Silence the pack with a swarm and flood the target area with honey.",
      "rule": "A group of 3, an armored enemy, a boss or a threat near the gate."
    },
    "school": "Wild",
    "unlock": true,
    "site": "Dry ground"
  },
  {
    "id": "ReefChoir",
    "name": "Reef Choir",
    "price": 200,
    "second": 160,
    "attack": "Singing coral traps ground enemies in bubbles, lifting them into reach of air defenses.",
    "paths": [
      {
        "name": "Coral Cathedral",
        "three": "A branching reef lifts several light enemies at once.",
        "four": "Burst bubbles splash enemies beneath them.",
        "ability": "Bubble chorus",
        "action": "Lift a group and burst all its bubbles together.",
        "rule": "Three light enemies are close enough to lift together.",
        "prices": [
          264,
          428,
          748
        ]
      },
      {
        "name": "Pearl Cradle",
        "three": "An oyster shell traps a single heavy creature close to the water.",
        "four": "The pearl grows heavier each time a tower hits it.",
        "ability": "Pearl drop",
        "action": "Drop the captive onto the road and stagger nearby enemies.",
        "rule": "The captive is above a group of ground enemies.",
        "prices": [
          224,
          412,
          700
        ]
      },
      {
        "name": "Siren Pool",
        "three": "A ring of shells carries lifted enemies back along the shore.",
        "four": "The drifting bubbles slow nearby walkers in their wake.",
        "ability": "Returning tide",
        "action": "Float the current captives back to the start of the reef.",
        "rule": "Two captives have drifted past the reef’s midpoint.",
        "prices": [
          276,
          464,
          772
        ]
      }
    ],
    "ultimate": {
      "name": "Pearl Temple",
      "ability": "Rising sea",
      "action": "Lift the whole pack and expose them to attacks.",
      "rule": "A group of 3, an armored enemy, a boss or a threat near the gate."
    },
    "school": "Wild",
    "unlock": true,
    "site": "Water"
  },
  {
    "id": "Skywatch",
    "name": "Mountain Brute",
    "price": 340,
    "second": 240,
    "attack": "A one-eyed Cyclops skewers flyers and one ground enemy beneath them. Pair him with Reef Choir.",
    "paths": [
      {
        "name": "Titanbreaker",
        "three": "Throw at ground enemies when the sky is clear.",
        "four": "Recover faster after a ground throw.",
        "ability": "Earthsplitter",
        "action": "Drive a heavy spear into one ground target.",
        "rule": "A ground enemy nears the gate with no flyers in reach.",
        "prices": [
          264,
          440,
          676
        ]
      },
      {
        "name": "Hundred Hands",
        "three": "Hunt the fastest flyers first.",
        "four": "Throw spears in quicker succession.",
        "ability": "Headwind",
        "action": "Drive flyers back and slow them for six seconds.",
        "rule": "At least two flyers are in reach.",
        "prices": [
          248,
          384,
          620
        ]
      },
      {
        "name": "Sky Hunter",
        "three": "Hook flyers and drag them to the ground.",
        "four": "Pull light flyers back toward the last bend.",
        "ability": "Forced landing",
        "action": "Pin a flyer to the road and expose it to allies.",
        "rule": "A flyer passes within reach of ground defenses.",
        "prices": [
          300,
          460,
          680
        ]
      }
    ],
    "ultimate": {
      "name": "Atlas the Skybreaker",
      "ability": "Bring Down the Sky",
      "action": "Rain spears onto the pack and ground every flyer in reach.",
      "rule": "A group of 3, an armored enemy, a boss or a threat near the gate."
    },
    "school": "Vanguard",
    "unlock": true,
    "site": "Dry ground"
  },
  {
    "id": "StormSpire",
    "name": "Storm Spire",
    "price": 408,
    "second": 240,
    "attack": "A floating storm orb sends lightning jumping from one enemy to the next.",
    "paths": [
      {
        "name": "Cloud Bridge",
        "three": "Tall paired prongs extend the distance between jumps.",
        "four": "Lightning can cross a gap between neighboring roads.",
        "ability": "Thunderhead",
        "action": "Bridge larger gaps between groups for several strikes.",
        "rule": "A second group is just beyond normal jumping distance.",
        "prices": [
          260,
          420,
          644
        ]
      },
      {
        "name": "Thunder Drum",
        "three": "A broad metal drum stores charge from each jump.",
        "four": "A full drum releases a short shock wave around the spire.",
        "ability": "Rolling thunder",
        "action": "Send the stored shock wave along the path.",
        "rule": "The drum is charged and a group is on its stretch of road.",
        "prices": [
          292,
          432,
          656
        ]
      },
      {
        "name": "Storm Eye",
        "three": "A floating eye draws repeated bolts toward the strongest nearby enemy.",
        "four": "A target with no nearby companions takes a second hit.",
        "ability": "Lightning crown",
        "action": "Surround one target with bolts that follow it for a short distance.",
        "rule": "A boss or heavy enemy is moving through the spire’s range.",
        "prices": [
          320,
          408,
          632
        ]
      }
    ],
    "ultimate": {
      "name": "Tempest Crown",
      "ability": "Storm front",
      "action": "Strike the pack with lightning and surround it with storms for 7s.",
      "rule": "A group of 3, an armored enemy, a boss or a threat near the gate."
    },
    "school": "Arcane",
    "unlock": true,
    "site": "Dry ground"
  },
  {
    "id": "EmberKiln",
    "name": "Ember Kiln",
    "price": 300,
    "second": 240,
    "attack": "A clay firebird drops hot coals that leave burning patches on the track.",
    "paths": [
      {
        "name": "Coal Garden",
        "three": "A wide grate holds hot patches on the road longer.",
        "four": "A creature leaving a patch carries one coal forward.",
        "ability": "Rekindle",
        "action": "Reignite the last few patches at once.",
        "rule": "A group reaches a patch that can burn again.",
        "prices": [
          276,
          444,
          664
        ]
      },
      {
        "name": "Phoenix Loft",
        "three": "A tall chimney houses a bird that follows one heavy enemy.",
        "four": "The bird scatters sparks at each bend its quarry passes.",
        "ability": "Homeward flight",
        "action": "Call the bird back in a fiery arc over every enemy between it and the kiln.",
        "rule": "Three enemies are between the firebird and its kiln.",
        "prices": [
          328,
          464,
          684
        ]
      },
      {
        "name": "Glassworks",
        "three": "A glowing crucible melts sand into a strip of glass.",
        "four": "Cooling glass cracks under the feet of the next group.",
        "ability": "Flash cool",
        "action": "Shatter the whole strip into a burst beneath passing enemies.",
        "rule": "Two enemies are on the same glass strip.",
        "prices": [
          300,
          436,
          716
        ]
      }
    ],
    "ultimate": {
      "name": "Firebird Keep",
      "ability": "Molten rain",
      "action": "Melt armor and set the ground pack ablaze for 8s.",
      "rule": "A group of 3, an armored enemy, a boss or a threat near the gate."
    },
    "school": "Arcane",
    "unlock": true,
    "site": "Dry ground"
  },
  {
    "id": "SunDial",
    "name": "Sun Dial",
    "price": 320,
    "second": 240,
    "attack": "A sweeping band of sunlight strikes every enemy it crosses once per rotation.",
    "paths": [
      {
        "name": "Twin Suns",
        "three": "Two bronze arms sweep opposite halves of the road.",
        "four": "The overlapping bands scorch enemies where they meet.",
        "ability": "High noon",
        "action": "Reverse both sweeps for an immediate second pass.",
        "rule": "Reversing now would strike at least two enemies again.",
        "prices": [
          312,
          472,
          680
        ]
      },
      {
        "name": "Dawn Terrace",
        "three": "A rising fan of mirrors stores light while no enemy is in reach.",
        "four": "The first enemy in a new group releases some stored light into its neighbors.",
        "ability": "Daybreak",
        "action": "Release all stored light in a broad advancing wave.",
        "rule": "Stored light can reach an incoming group.",
        "prices": [
          264,
          440,
          652
        ]
      },
      {
        "name": "Dusk Clock",
        "three": "A crescent pointer casts a moving shadow behind the light.",
        "four": "Enemies crossing the shadow slow after the first sweep.",
        "ability": "Long evening",
        "action": "Hold the light and shadow across one chosen stretch of road.",
        "rule": "A group enters a stretch of road the shadow can hold.",
        "prices": [
          292,
          428,
          672
        ]
      }
    ],
    "ultimate": {
      "name": "Solar Orrery",
      "ability": "Eclipse",
      "action": "A radiant shock wave meets a pair of burning sweeps.",
      "rule": "A group of 3, an armored enemy, a boss or a threat near the gate."
    },
    "school": "Arcane",
    "unlock": true,
    "site": "Dry ground",
    "mega": {
      "name": "Eclipse Engine",
      "ability": "Stolen Noon",
      "action": "Rewind marked foes up to 3 seconds. Slow bosses by 25% for 2 seconds.",
      "rule": "A boss or group passes the shadow hand."
    }
  },
  {
    "id": "MossHall",
    "name": "Moss Hall",
    "price": 248,
    "second": 200,
    "attack": "A stone guardian steps onto the road to block and strike a few ground enemies at a time.",
    "paths": [
      {
        "name": "Mountain Hall",
        "three": "A heavy stone arch summons a larger guardian for a crowded lane.",
        "four": "The guardian braces against the first rush after each rest.",
        "ability": "Stand firm",
        "action": "Anchor the guardian and hold a larger group.",
        "rule": "An additional enemy is about to pass a guardian at capacity.",
        "prices": [
          252,
          428,
          740
        ]
      },
      {
        "name": "Twin Lodges",
        "three": "Two smaller huts house guardians that cover separate stretches of road.",
        "four": "The free guardian helps its partner when one stretch is quiet.",
        "ability": "Change guard",
        "action": "Move both guardians to a chosen bend for a short time.",
        "rule": "Enemies are approaching a bend that one guardian cannot hold alone.",
        "prices": [
          328,
          480,
          724
        ]
      },
      {
        "name": "Seed Chapel",
        "three": "A leafy roof grows a sapling where the guardian last stood.",
        "four": "The sapling slows the next enemy that passes it.",
        "ability": "Awaken",
        "action": "Turn the saplings into temporary guardians.",
        "rule": "A group is approaching a sapling on an unguarded stretch.",
        "prices": [
          284,
          476,
          696
        ]
      }
    ],
    "ultimate": {
      "name": "Grove Eternal",
      "ability": "Ancient guardian",
      "action": "Raise a guardian in a living grove that holds and hurts enemies for 7s.",
      "rule": "A group of 3, an armored enemy, a boss or a threat near the gate."
    },
    "school": "Wild",
    "unlock": true,
    "site": "Dry ground"
  },
  {
    "id": "Farwatch",
    "name": "Farwatch",
    "price": 340,
    "second": 220,
    "attack": "A slow, powerful shot hits one visible enemy anywhere on the map, on land or in the air.",
    "paths": [
      {
        "name": "Starbreaker",
        "three": "Break armor before each hit.",
        "four": "Deal 50% more damage to bosses and enemies with at least 90 maximum health.",
        "ability": "Falling Star",
        "action": "Shatter one enemy’s ward and armor, then strike for 230 damage.",
        "rule": "A boss, armored enemy or warded enemy is visible.",
        "prices": [
          316,
          492,
          772
        ]
      },
      {
        "name": "Twin Lights",
        "three": "A spark jumps to a second enemy for half damage.",
        "four": "The second spark deals full damage.",
        "ability": "Double Time",
        "action": "Fire faster for 8 seconds, starting with your chosen target.",
        "rule": "At least three enemies are visible.",
        "prices": [
          328,
          504,
          756
        ]
      },
      {
        "name": "Winter Oath",
        "three": "Chill your target for 1.8 seconds.",
        "four": "Each hit also exposes the enemy for 2.5 seconds, increasing damage from all towers.",
        "ability": "Stillpoint",
        "action": "Stop and silence one enemy for 5 seconds, or 2 seconds for a boss.",
        "rule": "An enemy has covered at least two thirds of its route.",
        "prices": [
          288,
          456,
          714
        ]
      }
    ],
    "ultimate": {
      "name": "Astral Watch",
      "ability": "Cometfall",
      "action": "Pierce all defenses and burst in a second flash around the target.",
      "rule": "A group of 3, an armored enemy, a boss or a threat near the gate."
    },
    "school": "Vanguard",
    "unlock": false,
    "site": "Dry ground",
    "mega": {
      "name": "Northstar",
      "ability": "Constellation",
      "action": "Mark up to five threats. Spare shots converge on a lone boss.",
      "rule": "An armored threat or a group is in sight."
    }
  },
  {
    "id": "PlasmaPortal",
    "name": "Plasma Portal",
    "price": 300,
    "second": 208,
    "attack": "Spans a road. Each enemy takes one hit and slows briefly as it crosses this field.",
    "paths": [
      {
        "name": "Overload",
        "three": "Each crossing deals 65% more damage.",
        "four": "The field strips armor before striking.",
        "ability": "Solar pulse",
        "action": "Break wards and hit nearby enemies for 125 damage.",
        "rule": "A ward or a heavy enemy enters the field.",
        "prices": [
          284,
          462,
          748
        ]
      },
      {
        "name": "Lockfield",
        "three": "Briefly hold each enemy in the field.",
        "four": "Silence passing enemies for 3 seconds.",
        "ability": "Time lock",
        "action": "Hold nearby enemies for 4 seconds. Bosses stop for 1 second.",
        "rule": "Three or more enemies gather near the portal.",
        "prices": [
          306,
          428,
          764
        ]
      },
      {
        "name": "Afterglow",
        "three": "Expose passing enemies to extra damage for 3 seconds.",
        "four": "Reveal hidden enemies for 7 seconds as they pass.",
        "ability": "First light",
        "action": "Reveal, slow and expose all nearby enemies for 8 seconds.",
        "rule": "A hidden enemy or group of two is within reach.",
        "prices": [
          254,
          454,
          706
        ]
      }
    ],
    "ultimate": {
      "name": "Rift Cathedral",
      "ability": "Rift stasis",
      "action": "Strip wards, reveal and freeze the pack near the portal.",
      "rule": "A group of 3, an armored enemy, a boss or a threat near the gate."
    },
    "school": "Vanguard",
    "unlock": false,
    "site": "Road crossing",
    "mega": {
      "name": "Rift Sovereign",
      "ability": "Fold the Road",
      "action": "Echo the gate on each approach for 8 seconds. One echo hit per enemy.",
      "rule": "An armored threat or a group approaches the echoes."
    }
  },
  {
    "id": "CrownTreasury",
    "name": "Crown Treasury",
    "price": 340,
    "second": 180,
    "attack": "Build off-road to earn 30 gold per full wave. Each bank pays separately.",
    "paths": [
      {
        "name": "Royal Mint",
        "three": "Earn 65 gold every full wave.",
        "four": "Earn 90 gold every full wave.",
        "ability": "Double shift",
        "action": "Earn 120 gold. Double shift adds 60 to the next payout.",
        "rule": "Earn 120 gold plus a 60 gold bonus every full wave.",
        "prices": [
          250,
          350,
          550
        ]
      },
      {
        "name": "Interest Vault",
        "three": "Earn 45 plus 3% of up to 1,500 saved gold.",
        "four": "Earn 45 plus 5% of up to 1,500 gold held at wave clear.",
        "ability": "Compound",
        "action": "Earn 45 plus 8% of up to 1,500 gold. Double the next interest payment.",
        "rule": "Earn 45 gold plus 16% of up to 1,500 gold held at wave clear.",
        "prices": [
          240,
          365,
          570
        ]
      },
      {
        "name": "Toll House",
        "three": "Earn 45 plus 1 per passing enemy, up to 40 foes.",
        "four": "Earn 45 plus 2 per enemy in reach. Each of the first 40 pays once.",
        "ability": "Market day",
        "action": "Earn 45 plus 3 per passing enemy, up to 40. Double the next tolls.",
        "rule": "Earn 45 gold plus 6 per passing enemy, up to 40 per wave.",
        "prices": [
          275,
          395,
          590
        ]
      }
    ],
    "ultimate": {
      "name": "Grand Reserve",
      "ability": "Royal dividend",
      "action": "Combine steady income, interest and road tolls. Double the entire next payout.",
      "rule": "Double the Mint, interest and toll payouts every full wave."
    },
    "school": "Support",
    "unlock": false,
    "site": "Dry ground",
    "mega": {
      "name": "Dragonvault",
      "ability": "Wake the Hoard",
      "action": "Three Royal Dividends each wave. Collect 1, 2 or 3 gems for 400, 1,000 or 1,800 extra gold.",
      "rule": "Collect at three gems."
    }
  },
  {
    "id": "SpiritTotem",
    "name": "Spirit Totem",
    "price": 320,
    "second": 185,
    "attack": "Allies can hit all enemy types. Stack up to +100% range, +75% speed and +75% power.",
    "paths": [
      {
        "name": "Far Sight",
        "three": "Give nearby towers 30% more range.",
        "four": "Extend the range bonus to 40%.",
        "ability": "Horizon",
        "action": "Grant 50% range. Add 25% more for 8 seconds.",
        "rule": "An ally can reach an enemy with the extra range.",
        "prices": [
          305,
          475,
          855
        ]
      },
      {
        "name": "Quick Pulse",
        "three": "Nearby towers attack 20% faster.",
        "four": "Increase attack speed by 28%.",
        "ability": "Drumbeat",
        "action": "Grant 35% speed. Add 20% more for 8 seconds.",
        "rule": "A nearby tower has a target in reach.",
        "prices": [
          325,
          510,
          910
        ]
      },
      {
        "name": "War Paint",
        "three": "Nearby towers deal 20% more damage.",
        "four": "Increase the damage bonus to 28%.",
        "ability": "War cry",
        "action": "Grant 35% damage. Add 20% more for 8 seconds.",
        "rule": "A nearby tower has a target in reach.",
        "prices": [
          345,
          545,
          965
        ]
      }
    ],
    "ultimate": {
      "name": "Solar Idol",
      "ability": "Sun chant",
      "action": "Strengthen all three auras for 8 seconds. Nearby towers keep their sight.",
      "rule": "An ally can fire with the combined boost."
    },
    "school": "Support",
    "unlock": false,
    "site": "Dry ground",
    "mega": {
      "name": "Worldheart Totem",
      "ability": "Spirit Chorus",
      "action": "Two masks carry Solar Idol auras. For 8 s, idle hosts fire at enemies near the shrine.",
      "rule": "When enemies enter the shrine’s aura, idle hosts join the fight for 8 s."
    }
  },
  {
    "id": "Silkspan",
    "name": "Silkspan",
    "price": 260,
    "second": 155,
    "attack": "Stretch silk over a road. Every fifth crossing sends a cutting shuttle upstream. A boss fills the spool in one pass.",
    "paths": [
      {
        "name": "Swift Reel",
        "three": "Wind the spool in four crossings.",
        "four": "Every third crossing releases the shuttle.",
        "ability": "Double Pick",
        "action": "Send a second shuttle up the same lane.",
        "rule": "A shuttle can cut through a pack.",
        "prices": [
          285,
          475,
          796
        ]
      },
      {
        "name": "Steel Thread",
        "three": "Deal extra damage to armored enemies.",
        "four": "Cut away one layer of armor on impact.",
        "ability": "Sever",
        "action": "Rip armor from every enemy in the cut.",
        "rule": "An armored enemy is in the lane.",
        "prices": [
          315,
          509,
          862
        ]
      },
      {
        "name": "Crossweave",
        "three": "Save one stitch for the next spool.",
        "four": "Store two stitches after a pass.",
        "ability": "Fan Weave",
        "action": "Send a shuttle along each incoming road.",
        "rule": "An approach holds a group.",
        "prices": [
          295,
          496,
          838
        ]
      }
    ],
    "ultimate": {
      "name": "Grand Loom",
      "ability": "Backstitch",
      "action": "Cut every approach and strike again at the seam.",
      "rule": "A pack is near the seam."
    },
    "school": "Support",
    "unlock": false,
    "site": "Road crossing"
  },
  {
    "id": "PearlMortar",
    "name": "Pearl Mortar",
    "price": 280,
    "second": 170,
    "attack": "Launch a pearl from open water. Each of three skips hits a fresh stretch of road upstream.",
    "paths": [
      {
        "name": "Long Skip",
        "three": "Skip four times instead of three.",
        "four": "Cover more road between skips.",
        "ability": "Foam Trail",
        "action": "Scatter five bursts of foam against the current.",
        "rule": "A group is near the first splash.",
        "prices": [
          287,
          466,
          792
        ]
      },
      {
        "name": "Black Pearl",
        "three": "Trade a smaller splash for heavier hits.",
        "four": "Strike armor with twice the force.",
        "ability": "Deep Strike",
        "action": "Send a heavy pearl through armor.",
        "rule": "A large or armored enemy is in range.",
        "prices": [
          344,
          539,
          915
        ]
      },
      {
        "name": "Undertone",
        "three": "The last splash leaves a pool that slows.",
        "four": "Increase the pool’s size and duration.",
        "ability": "Low Tide",
        "action": "Slow a bend for four seconds.",
        "rule": "A group can be slowed near a bend.",
        "prices": [
          302,
          488,
          807
        ]
      }
    ],
    "ultimate": {
      "name": "Pearl Citadel",
      "ability": "Spring Tide",
      "action": "Launch two pearls in opposite directions. Their final splashes crack armor.",
      "rule": "Enemies fill the nearby road."
    },
    "school": "Wild",
    "unlock": false,
    "site": "Water"
  },
  {
    "id": "Wizard",
    "name": "Wizard",
    "price": 250,
    "second": 165,
    "attack": "Write a spell with every shot. Every third bolt echoes after a short delay, seeking a new foe if needed.",
    "paths": [
      {
        "name": "Red Ink",
        "three": "Write a burn on each enemy.",
        "four": "Burn for two more seconds.",
        "ability": "Brand",
        "action": "Repeat the burn on every survivor in reach.",
        "rule": "Several burning targets are in reach.",
        "prices": [
          312,
          472,
          826
        ]
      },
      {
        "name": "Blue Ink",
        "three": "Frost binds two enemies at once.",
        "four": "Keep the pair chilled longer.",
        "ability": "Still Page",
        "action": "Briefly freeze the lead pair.",
        "rule": "Two enemies can be stopped together.",
        "prices": [
          294,
          483,
          798
        ]
      },
      {
        "name": "Gold Ink",
        "three": "Break a ward before the bolt lands.",
        "four": "Silence the ward caster.",
        "ability": "Unwrite",
        "action": "Suppress hostile wards in reach.",
        "rule": "A ward or caster threatens the road.",
        "prices": [
          328,
          515,
          884
        ]
      }
    ],
    "ultimate": {
      "name": "Grand Magus",
      "ability": "Final Draft",
      "action": "Replay three written spells, one for each ink.",
      "rule": "A boss or a group is in reach."
    },
    "school": "Arcane",
    "unlock": false,
    "site": "Dry ground"
  },
  {
    "id": "Jet",
    "name": "Jet",
    "price": 380,
    "second": 205,
    "attack": "Build a dry launch pad and choose a flight line across the map. A strafing pass hits each enemy once.",
    "paths": [
      {
        "name": "Interceptor",
        "three": "Double the hit against flying foes.",
        "four": "Track hidden threats on the flight line.",
        "ability": "Climb",
        "action": "Redirect a pass through the lead flier.",
        "rule": "A flier needs intercepting.",
        "prices": [
          351,
          556,
          931
        ]
      },
      {
        "name": "Low Pass",
        "three": "Widen the attack strip.",
        "four": "Hit ground enemies harder.",
        "ability": "Carpet of Light",
        "action": "Leave a damaging strip behind the aircraft.",
        "rule": "A pack sits on the flight line.",
        "prices": [
          375,
          584,
          973
        ]
      },
      {
        "name": "Slipstream",
        "three": "Shorten the gap between passes.",
        "four": "Turn back for the next pass sooner.",
        "ability": "Afterburn",
        "action": "Double the next run’s power.",
        "rule": "A strong enemy crosses the flight line.",
        "prices": [
          394,
          612,
          992
        ]
      }
    ],
    "ultimate": {
      "name": "Sky Marshal",
      "ability": "Crosswind",
      "action": "Follow the main pass with a perpendicular sweep through its busiest point.",
      "rule": "A group can be caught in the second pass."
    },
    "school": "Vanguard",
    "unlock": false,
    "site": "Dry ground"
  },
  {
    "id": "Iris",
    "name": "Iris",
    "price": 300,
    "second": 184,
    "attack": "Curse a visible enemy for 2s. It explodes at full power when the curse expires or the enemy dies.",
    "paths": [
      {
        "name": "Shockwave",
        "three": "Expand the blast radius by 50%.",
        "four": "Double the original radius and break wards.",
        "ability": "Rupture",
        "action": "Set off a wide blast at triple power after 0.6s.",
        "rule": "A pack or boss is in reach.",
        "prices": [
          318,
          487,
          838
        ]
      },
      {
        "name": "Contagion",
        "three": "Each blast curses one nearby survivor.",
        "four": "Spread to two survivors for 70% damage.",
        "ability": "Mass Hex",
        "action": "Curse up to five enemies with short fuses.",
        "rule": "At least two targets or a boss are in reach.",
        "prices": [
          339,
          512,
          876
        ]
      },
      {
        "name": "Doom",
        "three": "Deal double damage to armored enemies and bosses.",
        "four": "Break an armor layer before the blast hits.",
        "ability": "Final Omen",
        "action": "Plant a heavy curse for four times the usual damage.",
        "rule": "A boss or armored enemy is in reach.",
        "prices": [
          365,
          567,
          948
        ]
      }
    ],
    "ultimate": {
      "name": "Dreadstar",
      "ability": "Totality",
      "action": "Mark up to five foes. Their blasts shatter wards, pierce armor and spread smaller curses.",
      "rule": "A heavy target, a pack or a threat near the gate."
    },
    "school": "Arcane",
    "unlock": false,
    "site": "Dry ground"
  },
  {
    "id": "Clockfinch",
    "name": "Clockfinch",
    "price": 300,
    "second": 175,
    "attack": "Every 6s, take 1s off a nearby level 5 power. Pin one ally or follow the longest cooldown.",
    "paths": [
      {
        "name": "Solo",
        "three": "Take 1.25s off the main timer.",
        "four": "Take 1.5s off the main timer.",
        "ability": "Encore",
        "action": "Take up to 6s off the main timer.",
        "rule": "An ally has at least 6s to recover.",
        "prices": [
          285,
          425,
          780
        ]
      },
      {
        "name": "Duet",
        "three": "Take 0.5s off a second local timer.",
        "four": "Take 1s off the second timer.",
        "ability": "Chorus",
        "action": "Take 3s off up to four local timers.",
        "rule": "A nearby power has at least 3s left.",
        "prices": [
          305,
          480,
          850
        ]
      },
      {
        "name": "Long Call",
        "three": "Pin an ally up to 8 units away.",
        "four": "Pin one ally anywhere.",
        "ability": "Relay",
        "action": "Take 3s off the main timer and its closest neighbor within 4.2 units.",
        "rule": "The main power has at least 3s left.",
        "prices": [
          275,
          465,
          810
        ]
      }
    ],
    "ultimate": {
      "name": "Concert Hall",
      "ability": "Reveille",
      "action": "Take 4s off up to five timers anywhere, longest first.",
      "rule": "A power has at least 4s left."
    },
    "school": "Support",
    "unlock": false,
    "site": "Dry ground"
  },
  {
    "id": "Lilywell",
    "name": "Lilywell",
    "price": 220,
    "second": 145,
    "attack": "Supply a water tower on dry ground or link one on water. Its ripple clears Drum Toad haste every 6s.",
    "paths": [
      {
        "name": "Twin Springs",
        "three": "Supply a second water tower.",
        "four": "Extend supply reach to 5.5.",
        "ability": "High Water",
        "action": "Give linked towers +25% range for 8s, up to the range cap.",
        "rule": "A threat is within the extended range.",
        "prices": [
          280,
          455,
          730
        ]
      },
      {
        "name": "Mirror Pool",
        "three": "Reveal hidden foes for 3s per ripple.",
        "four": "Reveal for 6s per ripple.",
        "ability": "Clear Rain",
        "action": "Strip wards and reveal for 6s around each linked tower.",
        "rule": "A ward or hidden foe enters the pool.",
        "prices": [
          270,
          421,
          720
        ]
      },
      {
        "name": "Reed Bed",
        "three": "Slow ground foes by 30% for 1s per ripple.",
        "four": "The slow lasts 2s.",
        "ability": "Still Pond",
        "action": "Root unwarded ground foes for 2.5s or bosses for 0.5s.",
        "rule": "Two ground foes or a boss enter the pool.",
        "prices": [
          295,
          463,
          788
        ]
      }
    ],
    "ultimate": {
      "name": "Lotus Court",
      "ability": "Monsoon",
      "action": "Supply four guests. Strip wards, reveal and slow for 4s, then grant High Water.",
      "rule": "A group, boss, hidden or warded foe enters a pool."
    },
    "school": "Support",
    "unlock": false,
    "site": "Dry ground"
  },
  {
    "id": "Quillworks",
    "name": "Quillworks",
    "price": 220,
    "second": 135,
    "attack": "Press a spiked ball every 2.5s. Store three and fire at the first unwarded foe in the chosen patch.",
    "paths": [
      {
        "name": "Quickpress",
        "three": "Press a ball every 1.9s.",
        "four": "Press a ball every 1.6s.",
        "ability": "Rush Order",
        "action": "Fill the rack and press a ball every 0.8s for 6s.",
        "rule": "The rack runs low with a foe in the patch.",
        "prices": [
          247,
          401,
          706
        ]
      },
      {
        "name": "Iron Teeth",
        "three": "Deal 50% extra damage to armor.",
        "four": "The first shot from a full rack breaks an armor layer.",
        "ability": "Wrecking Ball",
        "action": "The next ball breaks a ward and one armor layer, then hits for triple damage.",
        "rule": "An armored, warded or boss target arrives.",
        "prices": [
          285,
          446,
          760
        ]
      },
      {
        "name": "Split Quills",
        "three": "Chip two more foes in the patch for 40%.",
        "four": "Chips deal 60% damage.",
        "ability": "Pinwheel",
        "action": "Hit up to six foes in the patch for full damage with the next ball.",
        "rule": "At least two targets enter the patch.",
        "prices": [
          301,
          485,
          812
        ]
      }
    ],
    "ultimate": {
      "name": "Ironback",
      "ability": "Lockdown",
      "action": "Fill three magazines. Break a ward and armor on the leader, then hit up to five more foes.",
      "rule": "A heavy target, pack or ward reaches the patch."
    },
    "school": "Wild",
    "unlock": false,
    "site": "Dry ground"
  },
  {
    "id": "Galewing",
    "name": "Galewing",
    "price": 260,
    "second": 160,
    "attack": "Cut up to four foes per pass, ground or air. Flip the return curve to catch a second group.",
    "paths": [
      {
        "name": "Broadwing",
        "three": "Cut up to six foes on each pass.",
        "four": "Cut up to eight foes per pass.",
        "ability": "Gust",
        "action": "Double blade width for three throws.",
        "rule": "A group or boss is in reach.",
        "prices": [
          270,
          420,
          750
        ]
      },
      {
        "name": "Sky Shear",
        "three": "Hit flyers for 50% more.",
        "four": "Deal double damage to flyers.",
        "ability": "Skybreak",
        "action": "Hit every visible flyer in range for two blade hits.",
        "rule": "A flyer comes into reach.",
        "prices": [
          289,
          448,
          785
        ]
      },
      {
        "name": "Hook Edge",
        "three": "Deal 50% more on a repeat hit.",
        "four": "Double the repeat hit.",
        "ability": "Sundering Arc",
        "action": "Strip one armor layer on the outward pass of the next three throws.",
        "rule": "A boss or armored foe is in reach.",
        "prices": [
          319,
          495,
          860
        ]
      }
    ],
    "ultimate": {
      "name": "Crownwing",
      "ability": "Scissor Gale",
      "action": "Throw a fan of three blades. The outer pair curve inward on the return.",
      "rule": "A heavy target, pack or late runner is in reach."
    },
    "school": "Vanguard",
    "unlock": false,
    "site": "Dry ground"
  },
  {
    "id": "RoyalSalute",
    "name": "Royal Salute",
    "price": 440,
    "second": 280,
    "attack": "A goblin gunner leads ground targets. Pin a road bend to shell it as enemies arrive. Cannot fire up close.",
    "paths": [
      {
        "name": "Powder Monkey",
        "three": "Reload 20% sooner.",
        "four": "Reload 36% sooner.",
        "ability": "Triple salute",
        "action": "Fire three shells in quick succession.",
        "rule": "A pair, a boss or a group enters range.",
        "prices": [
          310,
          505,
          790
        ]
      },
      {
        "name": "Siegebreaker",
        "three": "Hit armored enemies 50% harder.",
        "four": "Deal double damage against armor.",
        "ability": "King’s ransom",
        "action": "Burst wards and break one armor layer before the blast.",
        "rule": "A shielded or armored foe or boss is in range.",
        "prices": [
          345,
          540,
          860
        ]
      },
      {
        "name": "Thunderclap",
        "three": "Increase the blast radius to 1.8.",
        "four": "Increase the blast radius to 2.2.",
        "ability": "Rattle the ranks",
        "action": "Stun enemies in the blast. Bosses recover sooner.",
        "rule": "Three foes or a boss enter range.",
        "prices": [
          325,
          515,
          810
        ]
      }
    ],
    "ultimate": {
      "name": "King’s Battery",
      "ability": "Royal barrage",
      "action": "Fire three wide blasts that break defenses and stun the pack.",
      "rule": "A group of 3, a boss, an armored foe or a threat near the gate."
    },
    "school": "Vanguard",
    "unlock": false,
    "site": "Dry ground"
  }
];

const maps = [
  {
    "id": "Orchard",
    "name": "Millbrook Hollow",
    "tier": "Beginner",
    "roads": "1 road",
    "boss": "ThornQueen",
    "tip": "Stand Galewing at the left end of the bridge. Aim Quillworks at the final stretch. A Hungry Grimoire behind Galewing will reveal the first hidden runners."
  },
  {
    "id": "Honeyglass",
    "name": "Honeyglass Vale",
    "tier": "Beginner",
    "roads": "Medium · 1 road",
    "boss": "ThornQueen",
    "tip": "The road doubles back beside the enormous hive. Set a tower on the inside of the curve so its circle touches both passes."
  },
  {
    "id": "Saffron",
    "name": "Saffron Dunes",
    "tier": "Beginner",
    "roads": "Large · 1 road",
    "boss": "Ashwing",
    "tip": "Line up a Galewing pass with the winding road between the oases. Flip the return preview and keep the arc that catches the next bend."
  },
  {
    "id": "Millbrook",
    "name": "The mill bridge",
    "tier": "Beginner",
    "roads": "Quick play",
    "boss": "",
    "tip": "Build a Bell Tower beside the bridge and put a Beacon across the water. Keep the crossing inside both circles so the beam can follow a target after the bell breaks its ward."
  },
  {
    "id": "Ciderbend",
    "name": "Ciderbend",
    "tier": "Beginner",
    "roads": "Medium · 1 road",
    "boss": "ThornQueen",
    "tip": "Work the inside of the long U-turn. One well-placed tower can attack both the inbound and outbound rows between the apple trees."
  },
  {
    "id": "KiteMeadow",
    "name": "Kite Meadow",
    "tier": "Beginner",
    "roads": "Medium · 1 road",
    "boss": "Ashwing",
    "tip": "The windmills mark the crests of a repeating path. Place a tower between two slopes and try flipping Galewing to retrace the bends."
  },
  {
    "id": "KilnSpiral",
    "name": "Kiln Spiral",
    "tier": "Beginner",
    "roads": "Medium · 1 road",
    "boss": "Ashwing",
    "tip": "Build between the parallel stretches of the spiral. A Bell Tower can hit several rows of the same wave as it winds inward."
  },
  {
    "id": "Shellsong",
    "name": "Shellsong Strand",
    "tier": "Beginner",
    "roads": "Large · 1 road",
    "boss": "TideRegent",
    "tip": "Water fills the pockets beneath the arches of the road. Preview a Pearl Mortar near the middle so the skips travel along the bends."
  },
  {
    "id": "RibbonFalls",
    "name": "Ribbon Falls",
    "tier": "Beginner",
    "roads": "Large · 1 road",
    "boss": "ThornQueen",
    "tip": "Use the elbow below the waterfall to catch runners as they turn. The long straight before it is a good place to aim Quillworks."
  },
  {
    "id": "TwinCauseways",
    "name": "Twin Causeways",
    "tier": "Intermediate",
    "roads": "2 roads",
    "boss": "TideRegent",
    "tip": "Follow the colored arrows at the fork. Put a crossing on the shared road and leave a spot near the reunion for anything that survives either side."
  },
  {
    "id": "Glowcap",
    "name": "Glowcap Glen",
    "tier": "Intermediate",
    "roads": "Medium · 2 roads",
    "boss": "ThornQueen",
    "tip": "Look between the glowing mushrooms for a spot that covers the inside of both bends. Put a slow there to keep each pack in range."
  },
  {
    "id": "Jade",
    "name": "Jade Steps",
    "tier": "Intermediate",
    "roads": "Large · 2 roads",
    "boss": "ThornQueen",
    "tip": "Work outward from the bend below the central pavilion. A defender between the two roads buys time to cover the outer curves."
  },
  {
    "id": "GlassCaldera",
    "name": "Glass Caldera",
    "tier": "Intermediate",
    "roads": "1 road",
    "boss": "Ashwing",
    "tip": "Pair Lilywell on the inside of the lower bend with a Pearl Mortar just to its left. Save room for a tower that can reach Ashwing in flight."
  },
  {
    "id": "IndigoWorks",
    "name": "Indigo Works",
    "tier": "Intermediate",
    "roads": "Large · 2 roads",
    "boss": "ThornQueen",
    "tip": "Put the first defense near the fork by the dye pools. A tower inside the far loop can cover the road above and below the rectangular pond."
  },
  {
    "id": "Whalebone",
    "name": "Whalebone Sound",
    "tier": "Intermediate",
    "roads": "Large · 2 roads",
    "boss": "TideRegent",
    "tip": "Give each shore its own defense. The roads reunite by the whale bones, a good spot for an attack that hits a group."
  },
  {
    "id": "BrassPost",
    "name": "Brass Post",
    "tier": "Intermediate",
    "roads": "Medium · 2 roads",
    "boss": "Ashwing",
    "tip": "Cover the main junction before building beside the pool. Add an air attacker that reaches both sides of the meeting point."
  },
  {
    "id": "Corkwood",
    "name": "Corkwood Crossing",
    "tier": "Intermediate",
    "roads": "Large · 2 roads",
    "boss": "ThornQueen",
    "tip": "The roads split around a pond and join again beside the trees. Put a slow at the junction to give your damage towers another shot."
  },
  {
    "id": "Raincatcher",
    "name": "Raincatcher Court",
    "tier": "Intermediate",
    "roads": "Large · 2 roads",
    "boss": "TideRegent",
    "tip": "Cover the straight stretch beneath the fountain. Use the pools for support and watch the two corners where the roads turn away from each other."
  },
  {
    "id": "Corsair",
    "name": "Corsair Keys",
    "tier": "Advanced",
    "roads": "XL · 2 roads",
    "boss": "TideRegent",
    "tip": "Save a spot near the middle crossing between islands. The Tide Regent sends reinforcements, so keep a second source of damage near the final stretch."
  },
  {
    "id": "Redrock",
    "name": "Redrock Run",
    "tier": "Advanced",
    "roads": "XL · 2 roads",
    "boss": "Ashwing",
    "tip": "Use the space between the two winding tracks to cover more road. Give Mountain Brute a clear shot at Ashwing above the railway."
  },
  {
    "id": "Frostglass",
    "name": "Frostglass Fjord",
    "tier": "Advanced",
    "roads": "XL · 3 roads",
    "boss": "TideRegent",
    "tip": "The glacier divides your firing lanes. Start at the shared bends, then add a Farwatch to pick off stragglers on the remote approach."
  },
  {
    "id": "Crownreach",
    "name": "Crownreach",
    "tier": "Advanced",
    "roads": "3 roads",
    "boss": "Crownreach",
    "tip": "Look for overlapping range on the turns around the central keep. Use a long-range attacker to help whichever approach falls behind when the three bosses arrive."
  },
  {
    "id": "Saltwind",
    "name": "Saltwind Pans",
    "tier": "Advanced",
    "roads": "XL · 3 roads",
    "boss": "TideRegent",
    "tip": "Three approaches narrow to one beside the salt pans. Aim along the shared straight, then add a burst near the junction for reinforcements."
  },
  {
    "id": "FloatingOpera",
    "name": "The Floating Opera",
    "tier": "Advanced",
    "roads": "XL · 2 roads",
    "boss": "ThornQueen",
    "tip": "The two roads hug opposite sides of the lake. Try a water tower near the shore and reserve enough gold for the other bank."
  },
  {
    "id": "Ironroot",
    "name": "Ironroot Foundry",
    "tier": "Advanced",
    "roads": "XL · 3 roads",
    "boss": "Ashwing",
    "tip": "Cover the point where the three tracks meet before the furnace. An air attacker can follow Ashwing as it leaves the straight and turns down."
  },
  {
    "id": "Amber",
    "name": "Amber Menagerie",
    "tier": "Advanced",
    "roads": "Large · 2 roads",
    "boss": "ThornQueen",
    "tip": "Watch the lower approach where it bends upward. A defender just inside the final bend can cover both the turn and the shared exit."
  },
  {
    "id": "MirrorTarn",
    "name": "Mirror Tarn",
    "tier": "Advanced",
    "roads": "XL · 3 roads",
    "boss": "Crownreach",
    "tip": "Two lakes separate three approaches. Cover the junction beside the observatory and use long range to help the most crowded road."
  },
  {
    "id": "Cloudspire",
    "name": "Cloudspire",
    "tier": "Expert",
    "roads": "XXL · 3 roads",
    "boss": "Crownreach",
    "tip": "Airships mark a wide field of winding bridges. A Farwatch can cover the gaps while each approach gets its own close defense."
  },
  {
    "id": "Lotus",
    "name": "Lotus Delta",
    "tier": "Expert",
    "roads": "XXL · 4 roads",
    "boss": "Crownreach",
    "tip": "Look for the central junction among the lantern boats. Protect the fourth approach too. An escort pack can slip by while your towers track the bosses."
  },
  {
    "id": "Starfall",
    "name": "Starfall Keep",
    "tier": "Expert",
    "roads": "XXL · 4 roads",
    "boss": "Crownreach",
    "tip": "Cover the bends below the clock tower before spreading out. Save a power for the fourth road when escorts arrive beside the Three Crowns."
  },
  {
    "id": "Needlepoint",
    "name": "Needlepoint",
    "tier": "Expert",
    "roads": "XXL · 4 roads",
    "boss": "Crownreach",
    "tip": "The four roads cross near the center of the grove. Look for a site clear of the trees whose attack circle reaches several arms at once."
  },
  {
    "id": "Lockkeeper",
    "name": "Lockkeeper’s Reach",
    "tier": "Expert",
    "roads": "XXL · 3 roads",
    "boss": "TideRegent",
    "tip": "Use the long canal edges for water towers. Keep coverage where the upper and lower roads cross the middle route."
  },
  {
    "id": "BasaltChoir",
    "name": "Basalt Choir",
    "tier": "Expert",
    "roads": "XL · 3 roads",
    "boss": "Ashwing",
    "tip": "Three approaches converge beside the organ pipes. Place a crossing just after the junction and keep an attacker ready for the airborne boss."
  },
  {
    "id": "SilentArchive",
    "name": "The Silent Archive",
    "tier": "Expert",
    "roads": "XXL · 4 roads",
    "boss": "Crownreach",
    "tip": "Set a defense near the central crossing, then cover the outer right angles. A Jet can follow one of the long corridors from a clear launch site."
  },
  {
    "id": "RooksGambit",
    "name": "Rook’s Gambit",
    "tier": "Expert",
    "roads": "XXL · 4 roads",
    "boss": "Crownreach",
    "tip": "The checkerboard has several tempting corners. Start near a central intersection, then cover the edges before the four approaches fill up."
  }
];

const creatures = [
  {
    "id": "ThornBeetle",
    "name": "Thorn Beetle",
    "type": "Enemy",
    "gold": 2,
    "loss": 1,
    "tip": "Thorn Beetles travel in packs. Let them bunch up before a Bell Tower sends its ring across the road.",
    "trait": "Pack runner",
    "hp": 11,
    "counters": [
      "BellTower",
      "Frostwell"
    ]
  },
  {
    "id": "CinderHare",
    "name": "Cinder Hare",
    "type": "Enemy",
    "gold": 4,
    "loss": 2,
    "tip": "The hare sprints between short rests. Put a Frostwell on a bend to give the rest of your towers time to fire.",
    "trait": "Sprinter",
    "hp": 19,
    "counters": [
      "Frostwell",
      "Beacon"
    ]
  },
  {
    "id": "SlateTortoise",
    "name": "Slate Tortoise",
    "type": "Enemy",
    "gold": 25,
    "loss": 8,
    "tip": "One layer of armor protects a heavy shell. Break it early and let a Beacon keep its beam on the tortoise.",
    "trait": "Armored",
    "hp": 154,
    "counters": [
      "Farwatch/A5",
      "Beacon"
    ]
  },
  {
    "id": "GaleMoth",
    "name": "Gale Moth",
    "type": "Enemy",
    "gold": 6,
    "loss": 3,
    "tip": "Gale Moths fly between brief landings. Put Mountain Brute where a spear can hit a moth and a ground enemy beneath it.",
    "trait": "Flying",
    "hp": 28,
    "counters": [
      "Skywatch",
      "Beacon/A5"
    ]
  },
  {
    "id": "VeilFox",
    "name": "Veil Fox",
    "type": "Enemy",
    "gold": 10,
    "loss": 3,
    "tip": "The fox slips out of sight between stops. Place a Hungry Grimoire ahead of your busiest bend to reveal the fox.",
    "trait": "Hidden",
    "hp": 44,
    "counters": [
      "MoonLantern",
      "SpiritTotem"
    ]
  },
  {
    "id": "WardSnail",
    "name": "Ward Snail",
    "type": "Enemy",
    "gold": 12,
    "loss": 4,
    "tip": "The snail gives nearby allies a protective ward. Break it with a Bell Tower or let Null reverse the spell.",
    "trait": "Ward bearer",
    "hp": 55,
    "counters": [
      "BellTower",
      "BellTower/B5"
    ]
  },
  {
    "id": "BloomKeeper",
    "name": "Bloom Keeper",
    "type": "Enemy",
    "gold": 18,
    "loss": 5,
    "tip": "The keeper restores part of its neighbors’ health. Focus your shots on the healer or send Null to intercept the next spell.",
    "trait": "Healer",
    "hp": 75,
    "counters": [
      "BellTower/A5",
      "Farwatch"
    ]
  },
  {
    "id": "BurrPod",
    "name": "Burr Pod",
    "type": "Enemy",
    "gold": 8,
    "loss": 2,
    "tip": "The pod splits into two Thorn Beetles when defeated. Save some area damage for the little ones.",
    "trait": "Splits on defeat",
    "hp": 25,
    "counters": [
      "BellTower",
      "EmberKiln"
    ]
  },
  {
    "id": "DrumToad",
    "name": "Drum Toad",
    "type": "Enemy",
    "gold": 15,
    "loss": 4,
    "tip": "Its beat speeds up nearby enemies. A Lilywell ripple clears the haste, and Null can turn it into a slow.",
    "trait": "Hastens allies",
    "hp": 59,
    "counters": [
      "Lilywell",
      "BellTower/A5"
    ]
  },
  {
    "id": "TrailRam",
    "name": "Trail Ram",
    "type": "Enemy",
    "gold": 20,
    "loss": 6,
    "tip": "A ram costs six village health if it breaks through. Leave a hard hitter on the final stretch.",
    "trait": "Heavy charge",
    "hp": 94,
    "counters": [
      "Beacon",
      "Frostwell"
    ]
  },
  {
    "id": "ThornQueen",
    "name": "Thorn Queen",
    "type": "Boss",
    "gold": 500,
    "loss": 100,
    "tip": "The queen sheds her armor, sprints and stops to rest. Put sustained damage near her stops and keep a second tower watching the pack.",
    "trait": "Stone shell",
    "hp": 1300,
    "counters": [
      "Farwatch/A5",
      "Beacon"
    ]
  },
  {
    "id": "TideRegent",
    "name": "Tide Regent",
    "type": "Boss",
    "gold": 500,
    "loss": 100,
    "tip": "The Regent sends another group every eight seconds. Its call can reach every approach in the second phase. Cover the side roads before focusing on the boss.",
    "trait": "Summons escorts",
    "hp": 3980,
    "counters": [
      "BellTower",
      "Farwatch/A5"
    ]
  },
  {
    "id": "Ashwing",
    "name": "Ashwing",
    "type": "Boss",
    "gold": 500,
    "loss": 100,
    "tip": "Ashwing lands between flights. At the first defeat a Cinder Egg takes its place. Break the egg within 6.5 seconds to prevent a faster second flight.",
    "trait": "Flight and rebirth",
    "hp": 1120,
    "counters": [
      "Skywatch",
      "Beacon/A5"
    ]
  },
  {
    "id": "CinderEgg",
    "name": "Cinder Egg",
    "type": "Ashwing’s second phase",
    "trait": "Rebirth",
    "counters": [
      "Beacon",
      "Farwatch/A5"
    ],
    "tip": "The shell holds 21.5% of Ashwing’s maximum health. Save a burst of damage for this short window. If it hatches, Ashwing returns with 58% health."
  },
  {
    "id": "BlackDragon",
    "name": "Black Dragon",
    "type": "Dragon",
    "gold": 1500,
    "loss": 100,
    "tip": "The first solitary dragon has one armor layer. Break it early. Give ground towers a clear angle on the landing spots.",
    "wave": 100,
    "hp": 35000,
    "trait": "Flying · 1 armor",
    "counters": [
      "Farwatch/A5",
      "Skywatch"
    ]
  },
  {
    "id": "RedDragon",
    "name": "Red Dragon",
    "type": "Dragon",
    "gold": 2000,
    "loss": 100,
    "tip": "The Red Dragon flies faster and has two layers of armor. Keep an armor breaker near the start of the route.",
    "wave": 200,
    "hp": 70000,
    "trait": "Flying · 2 armor",
    "counters": [
      "Farwatch/A5",
      "Skywatch"
    ]
  },
  {
    "id": "BlueDragon",
    "name": "Blue Dragon",
    "type": "Dragon",
    "gold": 2500,
    "loss": 100,
    "tip": "Three armor layers protect the Blue Dragon. Aim repeated armor breaks at the same target and keep air attacks nearby.",
    "wave": 300,
    "hp": 120000,
    "trait": "Flying · 3 armor",
    "counters": [
      "Farwatch/A5",
      "Skywatch"
    ]
  },
  {
    "id": "WhiteDragon",
    "name": "White Dragon",
    "type": "Dragon",
    "gold": 3000,
    "loss": 100,
    "tip": "Four layers and short landings make the White Dragon difficult to hold. Save a sustained power for a bend with overlapping attacks.",
    "wave": 400,
    "hp": 185000,
    "trait": "Flying · 4 armor",
    "counters": [
      "Farwatch/A5",
      "Skywatch"
    ]
  },
  {
    "id": "GoldDragon",
    "name": "Gold Dragon",
    "type": "Dragon",
    "gold": 3500,
    "loss": 100,
    "tip": "The fastest dragon carries five armor layers. Strip them one at a time before committing your strongest powers. The regular boss rotation returns at wave 510.",
    "wave": 500,
    "hp": 260000,
    "trait": "Flying · 5 armor",
    "counters": [
      "Farwatch/A5",
      "Skywatch"
    ]
  }
];
