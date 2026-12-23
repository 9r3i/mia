/* MHOutlanders -- garena version -- asia/pacific
 * started download and playing on fryday, december 18th 2026
 * as 9r3i
 */


/**
let img=new Image;
img.src='http://127.0.0.1:9307/?generate=image&client_name='
  +encodeURIComponent('Abu Ayyub Al Anshary');
document.body.innerHTML='';
document.body.append(img);
//*/

let header=['id','name','class','score','content'],
data=[
  [1,'dadang',5,3,'testing aja ini mah'],
  [2,'supri',4,6,'yang takkan pernah terlupakan selamanya dalam hidupku'],
  [3,'jeki',6,5,'test'],
],
coins=[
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
header_monster=Object.keys(power_each_monster[0]),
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
header_star=Object.keys(power_each_star[0]),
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
header_power_tier=Object.keys(power.star_tier_scaling[0]),
header_power_benchmark=Object.keys(power.monster_benchmarks[0]),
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
header_chapter=Object.keys(chapters[0]),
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
header_undergarments=Object.keys(undergarments.undergarments[0]);

/**/
(async function(){
  document.body.innerHTML='';
  //proTable(data,header);
  let proStyle={
    fontSize:'11px',
  };
  proTable(coins,Object.keys(coins[0]),proStyle);
  proTable(power_each_monster,header_monster,proStyle);
  proTable(power_each_star,header_star,proStyle);
  proTable(chapters,header_chapter,proStyle);
  proTable(power.star_tier_scaling,header_power_tier,proStyle);
  proTable(power.monster_benchmarks,header_power_benchmark,proStyle);
  proTable(undergarments.undergarments,header_undergarments,proStyle);
  let params=new URLSearchParams({
    
  }),
  search=params.toString();
  pro('loading...');
  let host='https://freeimage.host/api/1/upload?key=6d207e02198a847aa98d0a2a901485a5&format=json&source=',
  file='https://i.mdel.net/i/db/2023/8/2021924/2021924-500w.jpg',
  certBase='https://certificate-base.vercel.app/?generate=text&client_name=Abu%20Ayyub%20Al%20Anshary',
  //res=await fetch(certBase).then(r=>r.text()).catch(e=>'error:'+JSON.stringify(e));
  //certHost='https://certificate-base.vercel.app/',
  certHost='http://127.0.0.1:9307/',
  res=await certificateFetch(certHost,{
    generate:'text',
    client_name:'Abu Ayyub Al Anshary',
  });
  pro('loaded!');
  pro('size',res.length);
  div('img',{src:res,style:'max-width:100%;'}).appendTo(document.body);
  //pro(res);
})();


/* ===================[ fetch ]=================== */
async function certificateFetch(host='',data={}){
  let params=new URLSearchParams(data),
  search=params.toString(),
  url=host+'?'+search,
  res=await fetch(url).then(r=>r.text()).catch(e=>null);
  return res;
}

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
