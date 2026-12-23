/* MHOutlanders -- garena version -- asia/pacific
 * started download and playing on fryday, december 18th 2026
 * as 9r3i
 */
async function gravatarUrl(email, size = 128) {
  const normalized = email.trim().toLowerCase();
  const data = new TextEncoder().encode(normalized);
  const digest = await crypto.subtle.digest('SHA-256', data);
  const hash = [...new Uint8Array(digest)]
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
  let url=`https://gravatar.com/avatar/${hash}?s=${size}&d=identicon`;
  console.log(url);
  return url;
}

let email = 'luthfie@y7mail.com';
console.log(gravatarUrl(email));

let power_each_monster=[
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
customHeaders = {
  chapter: "Chapter",
  title: "Title",
  adventure_rank_gate: "Adventure Rank Gate",
  ecological_rank_gate: "Ecological Rank Gate",
  key_story_bosses: "Key Story Bosses"
};

console.log(jsonToTextTable(chapters, customHeaders));

/**
 * Converts an array of objects into an aligned plain-text table.
 * @param {Array<Object>} data - The JSON array of row objects.
 * @param {Object} [headersMap] - Optional mapping of object keys to display headers.
 * @returns {string} Formatted plain-text table.
 */
function jsonToTextTable(data, headersMap = {}) {
  if (!Array.isArray(data) || data.length === 0) {
    return "No data available.";
  }

  // Extract keys from the first object (or use keys defined in headersMap)
  const keys = Object.keys(headersMap).length > 0
    ? Object.keys(headersMap)
    : Object.keys(data[0]);

  // Format header labels (use custom map or convert snake_case to Title Case)
  const headers = keys.map((key) =>
    headersMap[key] ||
    key.replace(/_/g, " ").replace(/\b\w/g, (char) => char.toUpperCase())
  );

  // Convert cell values (joining arrays with ", ")
  const rows = data.map((row) =>
    keys.map((key) => {
      const val = row[key];
      if (Array.isArray(val)) return val.join(", ");
      return val !== null && val !== undefined ? String(val) : "";
    })
  );

  // Calculate maximum width for each column
  const colWidths = keys.map((_, colIndex) => {
    const cellLengths = rows.map((row) => row[colIndex].length);
    return Math.max(headers[colIndex].length, ...cellLengths);
  });

  // Helper to pad cells in a row
  const formatRow = (cells) =>
    cells.map((cell, i) => cell.padEnd(colWidths[i], " ")).join(" | ");

  const headerLine = formatRow(headers);
  const dividerLine = "-".repeat(headerLine.length);
  const bodyLines = rows.map(formatRow);

  return [headerLine, dividerLine, ...bodyLines].join("\n");
}



`
+------------------------+-----------------------------+----+
| Adventure Rank Bracket | EXP Required per Level      | ER |
+------------------------+-----------------------------+----+
| Ranks 1-5              | 500 - 800 EXP               | E1 |
| Ranks 5-10             | 900 - 1,300 EXP             |    |
| Ranks 10-15            | 1,400 - 1,800 EXP           | E2 |
| Ranks 15-20            | 4,000 - 4,600 EXP           | E3 |
| AR 20: Anjanath Ascension, Rarity 4 gear             |    |
| Ranks 20-25            | 4,000 - 4,600 EXP           | E4 |
| AR 25: Keepsake/Buddy cap 50)                        |    |
| Ranks 25-30            | 6,000 - 8,000 EXP           | E5 |
| AR 30: Radiant Barroth Ascension                     |    |
| Ranks 30-35            | 8,000 EXP                   | E6 |
| AR 35: Keepsake cap 70                               |    |
| Ranks 35-40            | 8,000 EXP                   | E7 |
| AR 40: Radiant Paolumu Ascension                     |    |
| Ranks 40-42            | 8,000 EXP                   |    |
| Late-game progression wall                           |    |
| Ranks 42-45            | 1,600 - 5,900 EXP           | E8 |
| AR 45: Radiant Tobi-Kadachi Ascension                |    |
| Ranks 45-50            | 6,300 - 12,000 EXP          | E9 |
| AR 50: ~243,500 cumulative EXP from AR 1             |    |
| Ranks 50-60            | Unconfirmed (12,000+ est.)  |    |
+------------------------+-----------------------------+----+
`;

`
+----------------------+--------------------+------------------------------------------------------------------------+
| Radiant Monster      | Elemental Weakness | Priority Target / Tip                                                  |
+----------------------+--------------------+------------------------------------------------------------------------+
| Radiant Great Jagras | Fire               | Focus on its belly when inflated.                                      |
| Radiant Kulu-Ya-Ku   | Water              | Hit the Radiantite crystal held in its foreclaws to disarm it.         |
| Radiant Pukei-Pukei  | Thunder            | Use blunt weapons and watch for expanded poison attacks.               |
| Radiant Barroth      | Fire               | Aim for the head and dodge double-charges during Radiant Rage.         |
| Radiant Rathian      | Thunder            | Sever the tail early to stop explosive venom crystals.                 |
| Radiant Diablos      | Ice                | Use Disruptor Ultimates when it burrows during frenzy.                 |
| Radiant Rathalos     | Thunder            | Aim for the head and interrupt breath attacks before deposits explode. |
+----------------------+--------------------+------------------------------------------------------------------------+

+-----------------------+--------------------+-----------------------------------------------------------------------------------+
| Radiant Monster       | Elemental Weakness | Priority Target / Tip                                                             |
+-----------------------+--------------------+-----------------------------------------------------------------------------------+
| Radiant Great Jagras  | Fire               | Focus on its belly when inflated.                                                 |
| Radiant Kulu-Ya-Ku    | Water              | Hit the Radiantite crystal held in its foreclaws to disarm it.                    |
| Radiant Pukei-Pukei   | Thunder            | Sever the tail early to reduce poison range and watch for expanded toxin attacks. |
| Radiant Great Girros  | Fire               | Clear smaller Girros adds first and avoid its paralytic fang lunges.              |
| Radiant Jyuratodus    | Thunder            | Strip its mud armor early and watch for Radiantite eruptions when it surfaces.    |
| Radiant Barroth       | Fire               | Aim for the head and dodge double-charges during Radiant Rage.                    |
| Radiant Anjanath      | Water              | Target its glowing throat and legs during frenzy to topple it before fire blasts. |
| Radiant Tobi-Kadachi  | Fire / Water / Ice | Break its tail to limit static charge buildup and agile aerial leaps.             |
| Radiant Tzitzi-Ya-Ku  | Thunder / Ice      | Break its head crests early to stop wide-area flash stuns.                        |
| Radiant Paolumu       | Fire               | Pop its inflated neck pouch with aerial or ranged hits to ground it.              |
| Radiant Legiana       | Fire               | Target its wings and tail to ground it and reduce ice AoE attacks.                |
| Radiant Odogaron      | Ice                | Use traps or crowd-control Ultimates to halt its rapid frenzy combos.             |
| Radiant Rathian       | Thunder            | Sever the tail early to stop explosive venom crystals.                            |
| Radiant Pink Rathian  | Dragon             | Stay clear of diagonal tail flips and sever the tail to curb venom bursts.        |
| Radiant Diablos       | Ice                | Use Disruptor Ultimates when it burrows during frenzy.                            |
| Radiant Black Diablos | Ice                | Bait its aggressive underground charges into traps before focusing on its horns.  |
| Radiant Rathalos      | Thunder            | Aim for the head and interrupt breath attacks before deposits explode.            |
+-----------------------+--------------------+-----------------------------------------------------------------------------------+


Chapter | Title | Adventure Rank Gate | Ecological Rank Gate | Key Story Bosses
---------------------------------------------------------------------------------------------------------------------------------------------------
Chapter 1 | In Pursuit of the Aurora's Chosen | AR 5 (mid-chapter) | New Adventurer IV / Aspiring Adventurer I | Great Jagras, Kulu-Ya-Ku, Pukei-Pukei, Great Girros
Chapter 2 | Blazing Pursuit | AR 17 | Ecological Rank 2 | Jyuratodus, Barroth, Anjanath, Radiant Rathian
Chapter 3 | The Engraved End | AR 22 | Ecological Rank 3 (Trusted Leader II) | Radiant Great Jagras, Radiant Pukei-Pukei, Tobi-Kadachi, Radiant Anjanath
Chapter 4 | Toward the Light | AR 29 (to unlock Ch. 5) | Ecological Rank 4 (Trusted Leader III) | Radiant Kulu-Ya-Ku, Radiant Barroth, Radiant Jyuratodus, Rathian, Rathalos
Chapter 5 | To the End of the Sands | AR 32 (to unlock Ch. 6) | Trusted Leader IV | Diablos, Radiant Great Girros, Radobaan, Radiant Tobi-Kadachi, Odogaron
Chapter 6 | Crimson Dusk | AR 40 (post-story Ruger Aidal Apex) | Elite Hunter tiers | Tzitzi-Ya-Ku, Paolumu, Legiana, Pink Rathian, Ruger Aidal


27 --> 69,900
31 --> 4 x 8000 = 32,000 + 69,900 = 101,900

--> 101,900 / 3,935,100 * 100 = 2.5961122
--> 3,935,100 / 101,900 = 38.6172718351
--> 101,900 / 6 = 16,983.333333333
--> 3,935,100 / 16,983.333333333 = 231.7036310153
--> 

Reaching Adventure Rank 60 in Monster Hunter Outlanders requires 3,935,100 total Adventure EXP from Rank 1 (including a massive spike starting at Rank 56 added in the November 21 update).
Note: You can earn up to 3,600 EXP daily from Daily Adventure Requests plus 200 EXP per 20 Energy spent on Hunt Requests. [1] (https://eso-ui.com/news/monster-hunter-outlanders-level-up-fast/)
To keep this concise, here is the breakdown grouped by progression tiers rather than a massive 60-row list. The full level-by-level breakdown is available on the MHO Builds EXP Chart.

Early & Mid-Game Ranks (1 to 42)

• Ranks 1 to 14: Costs start at 500 EXP (Rank 1 → 2) and rise by 100 each level up to 1,800 EXP (Rank 14 → 15), totaling 16,100 EXP.
• Ranks 15 to 24: Each rank requires 4,000 EXP per level, except for jumps to 4,600 EXP at Ranks 15 → 16, 16 → 17, and 21 → 22 (reaching 57,900 cumulative EXP at Rank 25).
• Ranks 25 to 26: Both levels require 6,000 EXP each (69,900 total EXP at Rank 27).
• Ranks 27 to 41: Every single rank in this 15-level stretch costs a flat 8,000 EXP per level (reaching 189,900 total EXP at Rank 42).

Late-Game Ranks (42 to 55)

• Ranks 42 to 49: Costs temporarily dip to 1,600 EXP (Rank 42 → 43) and climb irregularly through 4,200, 5,900, 6,300, 6,100, 6,600, 10,900, and 12,000 EXP (Rank 49 → 50), hitting 243,500 total EXP at Rank 50.
• Ranks 50 to 55: Requirements range from 11,700 EXP to 17,600 EXP per rank (peaking at Rank 52 → 53), reaching 335,100 total EXP at Rank 56.

Endgame Cap Spike (56 to 60)

• Rank 56 → 57: 72,000 EXP (407,100 cumulative)
• Rank 57 → 58: 288,000 EXP (695,100 cumulative)
• Rank 58 → 59: 1,080,000 EXP (1,775,100 cumulative)
• Rank 59 → 60: 2,160,000 EXP (3,935,100 cumulative)


You can also check the ESO-UI Leveling Guide for rank gates and Ecological Rank milestones tied to these levels.
If you are calculating how long it will take to hit a specific milestone, let me know:
• Your current Adventure Rank
• Your target Adventure Rank (e.g., Rank 40 for story completion or Rank 55 for Ecological Rank 10)
I can calculate the exact EXP gap and estimated days needed.

`;