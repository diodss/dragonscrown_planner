// Generated skill data. Sources: Dragon's Crown Wiki (names/descriptions/effects)
// and 4Gamer's Japanese skill tables (rank SP cost, category/level requirements, card art).
// Editable rank source: skills_ranks.csv (import via: py import_skills_csv.py)
const APP_DATA = {
  "maxSp": 155,
  "characterLevel": 99,
  "classes": [
    {
      "id": "fighter",
      "name": "Fighter",
      "image": "assets/classes/fighter.jpg",
      "skills": [
        {
          "id": "cyclone-masher",
          "name": "Cyclone Masher",
          "type": "Attack",
          "image": "assets/cards/fighter-cyclone-masher.jpg",
          "desc": "Increases duration of aerial attacks. Rapidly press square to activate.",
          "ranks": [
            {
              "sp": 1,
              "cat": 0,
              "level": 1,
              "effect": "Damage 20, Fall Speed - 30%"
            },
            {
              "sp": 1,
              "cat": 0,
              "level": 10,
              "effect": "Damage 22, Fall Speed - 45%, AoE 105%"
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 19,
              "effect": "Damage 23, Fall Speed - 60%, AoE 110%"
            },
            {
              "sp": 3,
              "cat": 3,
              "level": 30,
              "effect": "Damage 25, Fall Speed - 75%, AoE 115%"
            },
            {
              "sp": 5,
              "cat": 6,
              "level": 45,
              "effect": "Damage 30, Fall Speed - 95%, AoE 125%"
            }
          ]
        },
        {
          "id": "shockwave",
          "name": "Shockwave",
          "type": "Attack",
          "image": "assets/cards/fighter-shockwave.jpg",
          "desc": "Pound the ground to ripple it with shocks. Activate with down＋square.",
          "ranks": [
            {
              "sp": 1,
              "cat": 0,
              "level": 1,
              "effect": "Damage 15, two Shockwaves"
            },
            {
              "sp": 1,
              "cat": 0,
              "level": 8,
              "effect": "Damage 18, two Shockwaves"
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 16,
              "effect": "Damage 23, three Shockwaves"
            },
            {
              "sp": 3,
              "cat": 3,
              "level": 26,
              "effect": "Damage 30, three Shockwaves"
            },
            {
              "sp": 5,
              "cat": 6,
              "level": 40,
              "effect": "Damage 45, three Shockwaves"
            }
          ]
        },
        {
          "id": "judgement",
          "name": "Judgement",
          "type": "Attack",
          "image": "assets/cards/fighter-judgement.jpg",
          "desc": "Add a shockwave to your downward stab attack. Press down＋square midair to activate.",
          "ranks": [
            {
              "sp": 1,
              "cat": 0,
              "level": 3,
              "effect": "Damage 40"
            },
            {
              "sp": 1,
              "cat": 0,
              "level": 12,
              "effect": "Damage 44, Wave AoE 120%"
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 21,
              "effect": "Damage 46, Wave AoE 140%"
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 30,
              "effect": "Damage 48, Wave AoE 160%"
            },
            {
              "sp": 3,
              "cat": 6,
              "level": 39,
              "effect": "Damage 50, Wave AoE 180%"
            },
            {
              "sp": 3,
              "cat": 6,
              "level": 48,
              "effect": "Damage 52, Wave AoE 200%"
            },
            {
              "sp": 5,
              "cat": 9,
              "level": 57,
              "effect": "Damage 60, Wave AoE 300%"
            }
          ]
        },
        {
          "id": "rebuke",
          "name": "Rebuke",
          "type": "Attack",
          "image": "assets/cards/fighter-rebuke.jpg",
          "desc": "Power Smash and shockwave are strengthened. Press O on the ground.",
          "ranks": [
            {
              "sp": 1,
              "cat": 0,
              "level": 6,
              "effect": "Damage 440, Impact Damage 165"
            },
            {
              "sp": 1,
              "cat": 0,
              "level": 14,
              "effect": "Damage 480, Impact Damage 180, Wave AoE 130%"
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 22,
              "effect": "Damage 520, Impact Damage 195, Wave AoE 130%"
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 31,
              "effect": "Damage 560, Impact Damage 210, Wave AoE 145%"
            },
            {
              "sp": 3,
              "cat": 6,
              "level": 40,
              "effect": "Damage 600, Impact Damage 225, Wave AoE 160%"
            },
            {
              "sp": 3,
              "cat": 6,
              "level": 49,
              "effect": "Damage 640, Impact Damage 240, Wave AoE 185%"
            },
            {
              "sp": 5,
              "cat": 9,
              "level": 58,
              "effect": "Damage 800, Impact Damage 300, Wave AoE 285%"
            }
          ]
        },
        {
          "id": "tempest-edge",
          "name": "Tempest Edge",
          "type": "Attack",
          "image": "assets/cards/fighter-tempest-edge.jpg",
          "desc": "Creates a powerful storm of sword attacks by rapidly pressing square.",
          "ranks": [
            {
              "sp": 3,
              "cat": 0,
              "level": 15,
              "effect": "Damage 30, Duration 1.5 seconds"
            },
            {
              "sp": 1,
              "cat": 0,
              "level": 20,
              "effect": "Damage 33, Duration 1.9 seconds"
            },
            {
              "sp": 1,
              "cat": 3,
              "level": 25,
              "effect": "Damage 36, Duration 2.2 seconds, AoE 106%"
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 30,
              "effect": "Damage 41, Duration 2.4 seconds, AoE 110%"
            },
            {
              "sp": 2,
              "cat": 6,
              "level": 35,
              "effect": "Damage 45, Duration 2.7 seconds, AoE 114%"
            },
            {
              "sp": 3,
              "cat": 6,
              "level": 40,
              "effect": "Damage 50, Duration 2.9 seconds, AoE 119%"
            },
            {
              "sp": 3,
              "cat": 9,
              "level": 45,
              "effect": "Damage 54, Duration 3.2 seconds, AoE 124%"
            },
            {
              "sp": 4,
              "cat": 9,
              "level": 50,
              "effect": "Damage 60, Duration 3.4 seconds, AoE 130%"
            },
            {
              "sp": 4,
              "cat": 12,
              "level": 55,
              "effect": "Damage 66, Duration 3.7 seconds, AoE 136%"
            },
            {
              "sp": 6,
              "cat": 12,
              "level": 60,
              "effect": "Damage 75, Duration 4.2 seconds, AoE 150%"
            }
          ]
        },
        {
          "id": "cover-allies",
          "name": "Cover Allies",
          "type": "Defense",
          "image": "assets/cards/fighter-cover-allies.jpg",
          "desc": "Hold square on the ground to use your shield to protect allies and temporarily increases your attack power",
          "ranks": [
            {
              "sp": 1,
              "cat": 0,
              "level": 1,
              "effect": "Damage + 40%"
            },
            {
              "sp": 2,
              "cat": 0,
              "level": 17,
              "effect": "Effect Range 125%, Damage + 70%"
            },
            {
              "sp": 3,
              "cat": 3,
              "level": 36,
              "effect": "Effect Range 200%, Damage + 100%"
            }
          ]
        },
        {
          "id": "reflex-guard",
          "name": "Reflex Guard",
          "type": "Defense",
          "image": "assets/cards/fighter-reflex-guard.jpg",
          "desc": "Grants a chance to automatically guard when attacked.",
          "ranks": [
            {
              "sp": 1,
              "cat": 0,
              "level": 1,
              "effect": "25% to Guard."
            },
            {
              "sp": 1,
              "cat": 0,
              "level": 7,
              "effect": "30% to Guard."
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 16,
              "effect": "35% to Guard."
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 27,
              "effect": "40% to Guard."
            },
            {
              "sp": 3,
              "cat": 6,
              "level": 35,
              "effect": "50% to Guard."
            }
          ]
        },
        {
          "id": "bash",
          "name": "Bash",
          "type": "Defense",
          "image": "assets/cards/fighter-bash.jpg",
          "desc": "Press square after blocking an attack to counterattack and stun with your shield.",
          "ranks": [
            {
              "sp": 1,
              "cat": 0,
              "level": 4,
              "effect": "Damage 20, Stun 20% Chance"
            },
            {
              "sp": 1,
              "cat": 0,
              "level": 9,
              "effect": "Damage 24, Stun 25% Chance"
            },
            {
              "sp": 1,
              "cat": 3,
              "level": 14,
              "effect": "Damage 28, Stun 30% Chance"
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 19,
              "effect": "Damage 32, Stun 35% Chance"
            },
            {
              "sp": 2,
              "cat": 6,
              "level": 24,
              "effect": "Damage 36, Stun 40% Chance"
            },
            {
              "sp": 2,
              "cat": 6,
              "level": 29,
              "effect": "Damage 40, Stun 45% Chance"
            },
            {
              "sp": 3,
              "cat": 9,
              "level": 34,
              "effect": "Damage 44, Stun 50% Chance"
            },
            {
              "sp": 3,
              "cat": 9,
              "level": 40,
              "effect": "Damage 48, Stun 55% Chance"
            },
            {
              "sp": 4,
              "cat": 12,
              "level": 47,
              "effect": "Damage 52, Stun 60% Chance"
            },
            {
              "sp": 6,
              "cat": 12,
              "level": 54,
              "effect": "Damage 60, Stun 80% Chance"
            }
          ]
        },
        {
          "id": "reflect-missile",
          "name": "Reflect Missile",
          "type": "Defense",
          "image": "assets/cards/fighter-reflect-missile.jpg",
          "desc": "Grants a chance to reflect projectile weapons when guarding with your shield.",
          "ranks": [
            {
              "sp": 1,
              "cat": 0,
              "level": 11,
              "effect": "30% Chance"
            },
            {
              "sp": 1,
              "cat": 0,
              "level": 16,
              "effect": "35% Chance, Reflected shot Dealt damage +20%"
            },
            {
              "sp": 1,
              "cat": 3,
              "level": 21,
              "effect": "40% Chance, Reflected shot Dealt damage +40%"
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 27,
              "effect": "45% Chance, Reflected shot Dealt damage +65%"
            },
            {
              "sp": 2,
              "cat": 6,
              "level": 32,
              "effect": "50% Chance, Reflected shot Dealt damage +90%"
            },
            {
              "sp": 2,
              "cat": 6,
              "level": 37,
              "effect": "55% Chance, Reflected shot Dealt damage +115%"
            },
            {
              "sp": 3,
              "cat": 9,
              "level": 43,
              "effect": "65% Chance, Reflected shot Dealt damage +140%"
            },
            {
              "sp": 3,
              "cat": 9,
              "level": 48,
              "effect": "75% Chance, Reflected shot Dealt damage +165%"
            },
            {
              "sp": 4,
              "cat": 12,
              "level": 53,
              "effect": "90% Chance, Reflected shot Dealt damage +200%"
            },
            {
              "sp": 6,
              "cat": 12,
              "level": 58,
              "effect": "100% Chance, Reflected shot Dealt damage +250%"
            }
          ]
        },
        {
          "id": "distraction",
          "name": "Distraction",
          "type": "Support",
          "image": "assets/cards/fighter-distraction.jpg",
          "desc": "Calls enemies' attention to yourself. Use the Skill Item Distraction.",
          "ranks": [
            {
              "sp": 1,
              "cat": 0,
              "level": 1,
              "effect": "uses 5, Attracts 5 foes, Damage +10%"
            },
            {
              "sp": 2,
              "cat": 0,
              "level": 12,
              "effect": "uses 5, Attracts 6 foes, Damage +20%"
            },
            {
              "sp": 3,
              "cat": 3,
              "level": 24,
              "effect": "uses 5, Attracts 9 foes, Damage +30%"
            }
          ]
        },
        {
          "id": "sacrifice",
          "name": "Sacrifice",
          "type": "Support",
          "image": "assets/cards/fighter-sacrifice.jpg",
          "desc": "Take damage inflicted on your allies. Use the Skill Item Sacrifice.",
          "ranks": [
            {
              "sp": 1,
              "cat": 0,
              "level": 5,
              "effect": "uses 3, - 30% Damage received"
            },
            {
              "sp": 1,
              "cat": 0,
              "level": 11,
              "effect": "uses 3, - 40% Damage received"
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 19,
              "effect": "uses 3, - 50% Damage received"
            },
            {
              "sp": 3,
              "cat": 3,
              "level": 29,
              "effect": "uses 3, - 60% Damage received"
            },
            {
              "sp": 4,
              "cat": 6,
              "level": 42,
              "effect": "uses 3, -70% Damage received"
            }
          ]
        },
        {
          "id": "shield-tactics",
          "name": "Shield Tactics",
          "type": "Support",
          "image": "assets/cards/fighter-shield-tactics.jpg",
          "desc": "Boost your shield's effectiveness and make it harder to be moved.",
          "ranks": [
            {
              "sp": 1,
              "cat": 0,
              "level": 9,
              "effect": "Guard Holding + 20%, shield durability Loss -5"
            },
            {
              "sp": 1,
              "cat": 0,
              "level": 13,
              "effect": "Guard Holding + 30%, shield durability Loss -?"
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 18,
              "effect": "Guard Holding + 40%, shield durability Loss -10"
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 23,
              "effect": "Guard Holding + 50%, shield durability Loss -13"
            },
            {
              "sp": 3,
              "cat": 6,
              "level": 28,
              "effect": "Guard Holding + 60%, shield durability Loss -16"
            },
            {
              "sp": 3,
              "cat": 6,
              "level": 33,
              "effect": "Guard Holding + 70%, shield durability Loss -19"
            },
            {
              "sp": 4,
              "cat": 9,
              "level": 38,
              "effect": "Guard Holding + 85%, shield durability Loss -25"
            },
            {
              "sp": 4,
              "cat": 9,
              "level": 44,
              "effect": "Guard Holding + 100%, shield durability Loss -31"
            },
            {
              "sp": 5,
              "cat": 12,
              "level": 50,
              "effect": "Guard Holding + 120%, shield durability Loss -40"
            },
            {
              "sp": 6,
              "cat": 12,
              "level": 56,
              "effect": "Guard Holding + 150%, shield durability Loss -50"
            }
          ]
        }
      ]
    },
    {
      "id": "amazon",
      "name": "Amazon",
      "image": "assets/classes/amazon.jpg",
      "skills": [
        {
          "id": "stun-wave",
          "name": "Stun Wave",
          "type": "Air",
          "image": "assets/cards/amazon-stun-wave.jpg",
          "desc": "An aerial attack which combines a knockdown attack with a shockwave. down + square in midair to use.",
          "ranks": [
            {
              "sp": 1,
              "cat": 0,
              "level": 1,
              "effect": "Power 20"
            },
            {
              "sp": 1,
              "cat": 0,
              "level": 6,
              "effect": "Power 24, Shockwave distance + 20%"
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 12,
              "effect": "Power 28, Shockwave distance + 120%"
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 18,
              "effect": "Power 32, Shockwave distance + 130%"
            },
            {
              "sp": 3,
              "cat": 6,
              "level": 25,
              "effect": "Power 36, Shockwave distance + 140%"
            },
            {
              "sp": 3,
              "cat": 6,
              "level": 33,
              "effect": "Power 40, Shockwave distance + 150%"
            },
            {
              "sp": 5,
              "cat": 9,
              "level": 42,
              "effect": "Power 60, Shockwave distance + 190%"
            }
          ]
        },
        {
          "id": "neck-splitter",
          "name": "Neck Splitter",
          "type": "Air",
          "image": "assets/cards/amazon-neck-splitter.jpg",
          "desc": "Double jump + down + square for a powerful downward strike.",
          "ranks": [
            {
              "sp": 1,
              "cat": 0,
              "level": 3,
              "effect": "Power 150, Damage + 100%"
            },
            {
              "sp": 1,
              "cat": 0,
              "level": 8,
              "effect": "Power 155, Damage + 105%"
            },
            {
              "sp": 1,
              "cat": 3,
              "level": 14,
              "effect": "Power 162, Damage + 110%"
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 20,
              "effect": "Power 169, Damage + 115%"
            },
            {
              "sp": 2,
              "cat": 6,
              "level": 26,
              "effect": "Power 176, Damage + 120%"
            },
            {
              "sp": 3,
              "cat": 6,
              "level": 32,
              "effect": "Power 180, Damage + 130%"
            },
            {
              "sp": 3,
              "cat": 9,
              "level": 38,
              "effect": "Power 189, Damage + 140%"
            },
            {
              "sp": 4,
              "cat": 9,
              "level": 44,
              "effect": "Power 196, Damage + 155%"
            },
            {
              "sp": 4,
              "cat": 12,
              "level": 50,
              "effect": "Power 203, Damage + 170%"
            },
            {
              "sp": 6,
              "cat": 12,
              "level": 56,
              "effect": "Power 230, Damage + 200%"
            }
          ]
        },
        {
          "id": "deadly-revolution",
          "name": "Deadly Revolution",
          "type": "Air",
          "image": "assets/cards/amazon-deadly-revolution.jpg",
          "desc": "Allows you to change direction in midair while spinning with □ (square) and then → (right) or ← (left) in midair.",
          "ranks": [
            {
              "sp": 1,
              "cat": 0,
              "level": 11,
              "effect": "Power: 18 Direction changes: 2 Dealt damage: +30%"
            },
            {
              "sp": 1,
              "cat": 0,
              "level": 17,
              "effect": "Power: 20 Direction changes: 2 Dealt damage: +35%"
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 23,
              "effect": "Power: 22 Direction changes: 2 Dealt damage: +45%"
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 29,
              "effect": "Power: 24 Direction changes: 3 Dealt damage: +55%"
            },
            {
              "sp": 3,
              "cat": 6,
              "level": 36,
              "effect": "Power: 26 Direction changes: 3 Dealt damage: +70%"
            },
            {
              "sp": 3,
              "cat": 6,
              "level": 45,
              "effect": "Power: 28 Direction changes: 3 Dealt damage: +85%"
            },
            {
              "sp": 5,
              "cat": 9,
              "level": 54,
              "effect": "Power: 30 Direction changes: 4 Dealt damage: +100%"
            }
          ]
        },
        {
          "id": "brutal-drive",
          "name": "Brutal Drive",
          "type": "Ground",
          "image": "assets/cards/amazon-brutal-drive.jpg",
          "desc": "Power Smash and shockwaves are strengthened. Activate with ◯.",
          "ranks": [
            {
              "sp": 1,
              "cat": 0,
              "level": 1,
              "effect": "Power 440, Shockwave Power 165"
            },
            {
              "sp": 1,
              "cat": 0,
              "level": 6,
              "effect": "Power 480, Shockwave Power 180, Shockwave range 115%"
            },
            {
              "sp": 1,
              "cat": 3,
              "level": 12,
              "effect": "Power 520, Shockwave Power 195, Shockwave range 110%"
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 18,
              "effect": "Power 560, Shockwave Power 210, Shockwave range 115%"
            },
            {
              "sp": 2,
              "cat": 6,
              "level": 24,
              "effect": "Power 600, Shockwave Power 225, Shockwave range 120%"
            },
            {
              "sp": 3,
              "cat": 6,
              "level": 30,
              "effect": "Power 640, Shockwave Power 248, Shockwave range 125%"
            },
            {
              "sp": 3,
              "cat": 9,
              "level": 37,
              "effect": "Power 680, Shockwave Power 270, Shockwave range 130%"
            },
            {
              "sp": 4,
              "cat": 9,
              "level": 44,
              "effect": "Power 740, Shockwave Power 300, Shockwave range 135%"
            },
            {
              "sp": 4,
              "cat": 12,
              "level": 51,
              "effect": "Power 800, Shockwave Power 330, Shockwave range 140%"
            },
            {
              "sp": 6,
              "cat": 12,
              "level": 60,
              "effect": "Power 880, Shockwave Power 375, Shockwave range 190%"
            }
          ]
        },
        {
          "id": "parry",
          "name": "Parry",
          "type": "Ground",
          "image": "assets/cards/amazon-parry.jpg",
          "desc": "Parry enemy attacks and add temporary invincibility. Hold square right before parrying.",
          "ranks": [
            {
              "sp": 1,
              "cat": 0,
              "level": 4,
              "effect": "Power 100, Invincibility Duration 2 Seconds"
            },
            {
              "sp": 1,
              "cat": 0,
              "level": 9,
              "effect": "Power 110, Invincibility Duration 2.3 Seconds"
            },
            {
              "sp": 1,
              "cat": 3,
              "level": 14,
              "effect": "Power 120, Invincibility Duration 2.7 Seconds"
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 20,
              "effect": "Power 130, Invincibility Duration 3 Seconds"
            },
            {
              "sp": 2,
              "cat": 6,
              "level": 26,
              "effect": "Power 140, Invincibility Duration 3.3 Seconds"
            },
            {
              "sp": 2,
              "cat": 6,
              "level": 32,
              "effect": "Power 150, Invincibility Duration 3.7 Seconds"
            },
            {
              "sp": 3,
              "cat": 9,
              "level": 38,
              "effect": "Power 160, Invincibility Duration 4 Seconds"
            },
            {
              "sp": 3,
              "cat": 9,
              "level": 45,
              "effect": "Power 180, Invincibility Duration 4.3 Seconds"
            },
            {
              "sp": 3,
              "cat": 12,
              "level": 52,
              "effect": "Power 190, Invincibility Duration 4.7 Seconds"
            },
            {
              "sp": 4,
              "cat": 12,
              "level": 59,
              "effect": "Power 250, Invincibility Duration 5 Seconds"
            }
          ]
        },
        {
          "id": "punisher",
          "name": "Punisher",
          "type": "Ground",
          "image": "assets/cards/amazon-punisher.jpg",
          "desc": "Deal multiple four-hit combos on the ground. Will increase damage and chance of Beserk.",
          "ranks": [
            {
              "sp": 1,
              "cat": 0,
              "level": 10,
              "effect": "Power 20"
            },
            {
              "sp": 2,
              "cat": 0,
              "level": 21,
              "effect": "Power 40"
            },
            {
              "sp": 3,
              "cat": 3,
              "level": 40,
              "effect": "Power 60"
            }
          ]
        },
        {
          "id": "brandish",
          "name": "Brandish",
          "type": "Ground",
          "image": "assets/cards/amazon-brandish.jpg",
          "desc": "A spinning attack with invincibility. Press right or left+ square after a four-hit combo on the ground.",
          "ranks": [
            {
              "sp": 3,
              "cat": 0,
              "level": 15,
              "effect": "Power 100, 1 Spin"
            },
            {
              "sp": 1,
              "cat": 0,
              "level": 22,
              "effect": "Power 110, 2 Spins"
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 30,
              "effect": "Power 120, 3 Spins"
            },
            {
              "sp": 3,
              "cat": 3,
              "level": 39,
              "effect": "Power 130, 4 Spins"
            },
            {
              "sp": 5,
              "cat": 6,
              "level": 48,
              "effect": "Power 150, 5 Spins"
            }
          ]
        },
        {
          "id": "berserk",
          "name": "Berserk",
          "type": "Support",
          "image": "assets/cards/amazon-berserk.jpg",
          "desc": "Attack an enemy multiple times consecutively for increased attack power and speed.",
          "ranks": [
            {
              "sp": 1,
              "cat": 0,
              "level": 1,
              "effect": "Damage during Berserk + 10%"
            },
            {
              "sp": 1,
              "cat": 0,
              "level": 7,
              "effect": "Damage during Berserk + 15%"
            },
            {
              "sp": 1,
              "cat": 3,
              "level": 13,
              "effect": "Damage during Berserk + 20%"
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 19,
              "effect": "Damage during Berserk + 25%"
            },
            {
              "sp": 2,
              "cat": 6,
              "level": 25,
              "effect": "Damage during Berserk + 30%"
            },
            {
              "sp": 3,
              "cat": 6,
              "level": 31,
              "effect": "Damage during Berserk + 35%"
            },
            {
              "sp": 3,
              "cat": 9,
              "level": 37,
              "effect": "Damage during Berserk + 40%"
            },
            {
              "sp": 4,
              "cat": 9,
              "level": 43,
              "effect": "Damage during Berserk + 45%"
            },
            {
              "sp": 4,
              "cat": 12,
              "level": 49,
              "effect": "Damage during Berserk + 50%"
            },
            {
              "sp": 6,
              "cat": 12,
              "level": 55,
              "effect": "Damage during Berserk + 60%"
            }
          ]
        },
        {
          "id": "adrenaline",
          "name": "Adrenaline",
          "type": "Support",
          "image": "assets/cards/amazon-adrenaline.jpg",
          "desc": "Strength increases as HP decreases",
          "ranks": [
            {
              "sp": 1,
              "cat": 0,
              "level": 1,
              "effect": "Damage 30%"
            },
            {
              "sp": 1,
              "cat": 0,
              "level": 6,
              "effect": "Damage 40%"
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 12,
              "effect": "Damage 50%"
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 20,
              "effect": "Damage 60%"
            },
            {
              "sp": 3,
              "cat": 6,
              "level": 28,
              "effect": "Damage 70%"
            },
            {
              "sp": 3,
              "cat": 6,
              "level": 38,
              "effect": "Damage 80%"
            },
            {
              "sp": 4,
              "cat": 9,
              "level": 51,
              "effect": "Damage 100%"
            }
          ]
        },
        {
          "id": "war-paint",
          "name": "War Paint",
          "type": "Support",
          "image": "assets/cards/amazon-war-paint.jpg",
          "desc": "Summon clones that unleash multiple attacks. (Uses War Paint item)",
          "ranks": [
            {
              "sp": 2,
              "cat": 0,
              "level": 5,
              "effect": "Uses 3, Clones 1, 10 second duration"
            },
            {
              "sp": 3,
              "cat": 0,
              "level": 27,
              "effect": "Uses 3, Clones 1, 15 second duration"
            },
            {
              "sp": 4,
              "cat": 3,
              "level": 46,
              "effect": "Uses 3, Clones 2, 20 second duration"
            }
          ]
        },
        {
          "id": "incite-rage",
          "name": "Incite Rage",
          "type": "Support",
          "image": "assets/cards/amazon-incite-rage.jpg",
          "desc": "Go into Berserker mode in exchange for HP. (Use Incite Rage item)",
          "ranks": [
            {
              "sp": 1,
              "cat": 0,
              "level": 9,
              "effect": "3 Uses, 50% Hp loss, Berserk Lvl 3, +3 sec Berserk time"
            },
            {
              "sp": 2,
              "cat": 0,
              "level": 20,
              "effect": "4 Uses, 50% Hp loss, Berserk Lvl 2, +3 sec Berserk time"
            }
          ]
        },
        {
          "id": "iron-will",
          "name": "Iron Will",
          "type": "Support",
          "image": "assets/cards/amazon-iron-will.jpg",
          "desc": "Ignores knockback temporarily in exchange for HP and only take 1 damage from all attacks. (Uses Iron Will item)",
          "ranks": [
            {
              "sp": 1,
              "cat": 0,
              "level": 13,
              "effect": "Uses 3, 8 Second Duration"
            },
            {
              "sp": 1,
              "cat": 0,
              "level": 21,
              "effect": "Uses 3, 12 Second Duration"
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 29,
              "effect": "Uses 4, 12 Second Duration"
            },
            {
              "sp": 3,
              "cat": 3,
              "level": 40,
              "effect": "Uses 4, 16 Second Duration"
            },
            {
              "sp": 5,
              "cat": 6,
              "level": 52,
              "effect": "Uses 5, 20 Second Duration"
            }
          ]
        }
      ]
    },
    {
      "id": "dwarf",
      "name": "Dwarf",
      "image": "assets/classes/dwarf.jpg",
      "skills": [
        {
          "id": "power-bomb",
          "name": "Power Bomb",
          "type": "Attack",
          "image": "assets/cards/dwarf-power-bomb.jpg",
          "desc": "Adds shockwaves to throwing attacks.",
          "ranks": [
            {
              "sp": 1,
              "cat": 0,
              "level": 1,
              "effect": "+ 20% Damage to throwing attacks"
            },
            {
              "sp": 1,
              "cat": 0,
              "level": 6,
              "effect": "+ 30% Damage to throwing attacks, Shockwave range 105%"
            },
            {
              "sp": 1,
              "cat": 3,
              "level": 11,
              "effect": "+ 40% Damage to throwing attacks, Shockwave range 110%"
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 16,
              "effect": "+ 50% Damage to throwing attacks, Shockwave range 115%"
            },
            {
              "sp": 2,
              "cat": 6,
              "level": 22,
              "effect": "+ 60% Damage to throwing attacks, Shockwave range 120%"
            },
            {
              "sp": 3,
              "cat": 6,
              "level": 28,
              "effect": "+ 75% Damage to throwing attacks, Shockwave range 125%"
            },
            {
              "sp": 3,
              "cat": 9,
              "level": 34,
              "effect": "+ 90% Damage to throwing attacks, Shockwave range 130%"
            },
            {
              "sp": 4,
              "cat": 9,
              "level": 40,
              "effect": "+ 105% Damage to throwing attacks, Shockwave range 135%"
            },
            {
              "sp": 4,
              "cat": 12,
              "level": 47,
              "effect": "+ 120% Damage to throwing attacks, Shockwave range 140%"
            },
            {
              "sp": 5,
              "cat": 12,
              "level": 55,
              "effect": "+ 150% Damage to throwing attacks, Shockwave range 180%"
            }
          ]
        },
        {
          "id": "lethal-fists",
          "name": "Lethal Fists",
          "type": "Attack",
          "image": "assets/cards/dwarf-lethal-fists.jpg",
          "desc": "Increases the damage dealt for all bare-fisted attacks",
          "ranks": [
            {
              "sp": 1,
              "cat": 0,
              "level": 1,
              "effect": "+ 20% Damage to barefisted attacks."
            },
            {
              "sp": 1,
              "cat": 0,
              "level": 7,
              "effect": "+ 40% Damage to barefisted attacks."
            },
            {
              "sp": 1,
              "cat": 3,
              "level": 12,
              "effect": "+ 60% Damage to barefisted attacks."
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 18,
              "effect": "+ 80% Damage to barefisted attacks."
            },
            {
              "sp": 2,
              "cat": 6,
              "level": 23,
              "effect": "+ 100% Damage to barefisted attacks."
            },
            {
              "sp": 3,
              "cat": 6,
              "level": 29,
              "effect": "+ 120% Damage to barefisted attacks."
            },
            {
              "sp": 3,
              "cat": 9,
              "level": 35,
              "effect": "+ 140% Damage to barefisted attacks."
            },
            {
              "sp": 4,
              "cat": 9,
              "level": 41,
              "effect": "+ 160% Damage to barefisted attacks."
            },
            {
              "sp": 4,
              "cat": 12,
              "level": 48,
              "effect": "+ 180% Damage to barefisted attacks."
            },
            {
              "sp": 5,
              "cat": 12,
              "level": 56,
              "effect": "+ 250% Damage to barefisted attacks."
            }
          ]
        },
        {
          "id": "eagle-dive",
          "name": "Eagle Dive",
          "type": "Attack",
          "image": "assets/cards/dwarf-eagle-dive.jpg",
          "desc": "A mid-air glide attack. (Double jump and x)",
          "ranks": [
            {
              "sp": 1,
              "cat": 0,
              "level": 3,
              "effect": "Allows Glide Attacks."
            },
            {
              "sp": 1,
              "cat": 0,
              "level": 10,
              "effect": "爆弾威力 60 / 爆弾個数 3"
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 19,
              "effect": "Allows Dropping 4 bombs, 70% bomb power"
            },
            {
              "sp": 3,
              "cat": 3,
              "level": 30,
              "effect": "Allows Dropping 5 bombs, 80% bomb power"
            },
            {
              "sp": 5,
              "cat": 6,
              "level": 42,
              "effect": "Allows Dropping 6 bombs, 90% bomb power"
            }
          ]
        },
        {
          "id": "grand-smash",
          "name": "Grand Smash",
          "type": "Attack",
          "image": "assets/cards/dwarf-grand-smash.jpg",
          "desc": "A powerful attack which requires the temporary loss of your weapon. Activate with Power Smash O.",
          "ranks": [
            {
              "sp": 1,
              "cat": 0,
              "level": 9,
              "effect": "Power 110, Thunder Power 36, 3 Lightning strikes"
            },
            {
              "sp": 1,
              "cat": 0,
              "level": 17,
              "effect": "威力 130 / 発生する雷撃の数 5 / 威力（雷） 39"
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 27,
              "effect": "Power 135, Thunder Power 42, 7 Lightning strikes"
            },
            {
              "sp": 3,
              "cat": 3,
              "level": 39,
              "effect": "Power 150, Thunder Power 47, 9 Lightning strikes"
            },
            {
              "sp": 5,
              "cat": 6,
              "level": 53,
              "effect": "Power 170, Thunder Power 55, 12 Lightning strikes"
            }
          ]
        },
        {
          "id": "frenzy",
          "name": "Frenzy",
          "type": "Attack",
          "image": "assets/cards/dwarf-frenzy.jpg",
          "desc": "A powerful rush attack. Activate by rapidly pressing square.",
          "ranks": [
            {
              "sp": 3,
              "cat": 0,
              "level": 15,
              "effect": "Power 40, Duration 1.5 seconds"
            },
            {
              "sp": 1,
              "cat": 0,
              "level": 25,
              "effect": "威力 36 / 威力（フィニッシュ） 60 / 持続時間（秒） 2"
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 36,
              "effect": "Power 50, Duration 2.5 seconds"
            },
            {
              "sp": 3,
              "cat": 3,
              "level": 48,
              "effect": "Power 60, Duration 3 seconds"
            },
            {
              "sp": 5,
              "cat": 6,
              "level": 60,
              "effect": "Power 70, Duration 4 seconds"
            }
          ]
        },
        {
          "id": "bomb-sachel",
          "name": "Bomb Sachel",
          "type": "Item",
          "image": "assets/cards/dwarf-bomb-sachel.jpg",
          "desc": "Use a Bomb Satchel item to carry around and use bombs.",
          "ranks": [
            {
              "sp": 1,
              "cat": 0,
              "level": 1,
              "effect": "Uses 4"
            },
            {
              "sp": 1,
              "cat": 0,
              "level": 8,
              "effect": "使用回数 6"
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 20,
              "effect": "Uses 8"
            },
            {
              "sp": 3,
              "cat": 3,
              "level": 33,
              "effect": "Uses 10"
            },
            {
              "sp": 5,
              "cat": 6,
              "level": 46,
              "effect": "Uses 15"
            }
          ]
        },
        {
          "id": "fire-barrel",
          "name": "Fire Barrel",
          "type": "Item",
          "image": "assets/cards/dwarf-fire-barrel.jpg",
          "desc": "Use a Fire Barrel item to produce an exploding barrel that can be picked up and hurled.",
          "ranks": [
            {
              "sp": 1,
              "cat": 0,
              "level": 9,
              "effect": "Uses 3"
            },
            {
              "sp": 1,
              "cat": 0,
              "level": 13,
              "effect": "使用回数 4"
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 24,
              "effect": "Uses 5"
            },
            {
              "sp": 3,
              "cat": 3,
              "level": 38,
              "effect": "Uses 6"
            },
            {
              "sp": 5,
              "cat": 6,
              "level": 52,
              "effect": "Uses 9"
            }
          ]
        },
        {
          "id": "magma-infusion",
          "name": "Magma Infusion",
          "type": "Item",
          "image": "assets/cards/dwarf-magma-infusion.jpg",
          "desc": "Use a Lava Bracer item to add fire properties to any attack.",
          "ranks": [
            {
              "sp": 1,
              "cat": 0,
              "level": 10,
              "effect": "Uses 3, 15 Seconds, 10% Burn Chance, Explosion frame count interval 20"
            },
            {
              "sp": 1,
              "cat": 0,
              "level": 17,
              "effect": "使用回数 4 / 持続時間（秒） 18 / 炎上確率（%） 15 / 爆発発生間隔（フレーム） 19"
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 25,
              "effect": "Uses 5, 15 Seconds, 20% Burn Chance, Explosion frame count interval 18"
            },
            {
              "sp": 3,
              "cat": 3,
              "level": 34,
              "effect": "Uses 6, 15 Seconds, 25% Burn Chance, Explosion frame count interval 17"
            },
            {
              "sp": 5,
              "cat": 6,
              "level": 45,
              "effect": "Uses 12, 15 Seconds, 50% Burn Chance, Explosion frame count interval 12"
            }
          ]
        },
        {
          "id": "powder-mastery",
          "name": "Powder Mastery",
          "type": "Item",
          "image": "assets/cards/dwarf-powder-mastery.jpg",
          "desc": "Increases explosive damage.",
          "ranks": [
            {
              "sp": 1,
              "cat": 0,
              "level": 14,
              "effect": "+ 20% Damage."
            },
            {
              "sp": 1,
              "cat": 0,
              "level": 19,
              "effect": "炎ダメージ上昇率（%） 25"
            },
            {
              "sp": 1,
              "cat": 3,
              "level": 24,
              "effect": "+ 30% Damage."
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 29,
              "effect": "+ 35% Damage."
            },
            {
              "sp": 2,
              "cat": 6,
              "level": 34,
              "effect": "+ 40% Damage."
            },
            {
              "sp": 3,
              "cat": 6,
              "level": 39,
              "effect": "+ 50% Damage."
            },
            {
              "sp": 3,
              "cat": 9,
              "level": 44,
              "effect": "+ 60% Damage."
            },
            {
              "sp": 4,
              "cat": 9,
              "level": 49,
              "effect": "+ 70% Damage."
            },
            {
              "sp": 4,
              "cat": 12,
              "level": 54,
              "effect": "+ 80% Damage."
            },
            {
              "sp": 5,
              "cat": 12,
              "level": 59,
              "effect": "+ 100% Damage."
            }
          ]
        },
        {
          "id": "trinket-maniac",
          "name": "Trinket Maniac",
          "type": "Support",
          "image": "assets/cards/dwarf-trinket-maniac.jpg",
          "desc": "Heal HP and equipment durabiliy when picking up score items.",
          "ranks": [
            {
              "sp": 1,
              "cat": 0,
              "level": 1,
              "effect": "+ 2 Hp, Durability recovery +1"
            },
            {
              "sp": 1,
              "cat": 0,
              "level": 6,
              "effect": "HP回復量増加 +3"
            },
            {
              "sp": 1,
              "cat": 3,
              "level": 11,
              "effect": "+ 4 Hp, Durability recovery +1"
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 16,
              "effect": "+ 5 Hp, Durability recovery +2"
            },
            {
              "sp": 2,
              "cat": 6,
              "level": 21,
              "effect": "+ 6 Hp, Durability recovery +2"
            },
            {
              "sp": 2,
              "cat": 6,
              "level": 26,
              "effect": "+ 7 Hp, Durability recovery +2"
            },
            {
              "sp": 3,
              "cat": 9,
              "level": 32,
              "effect": "+ 8 Hp, Durability recovery +3"
            },
            {
              "sp": 3,
              "cat": 9,
              "level": 38,
              "effect": "+ 9 Hp, Durability recovery +3"
            },
            {
              "sp": 4,
              "cat": 12,
              "level": 45,
              "effect": "+ 10 Hp, Durability recovery +3"
            },
            {
              "sp": 5,
              "cat": 12,
              "level": 51,
              "effect": "+ 15 Hp, Durability recovery +5"
            }
          ]
        },
        {
          "id": "rock-skin",
          "name": "Rock Skin",
          "type": "Support",
          "image": "assets/cards/dwarf-rock-skin.jpg",
          "desc": "Increases defense while pumped up. Activate by holding square.",
          "ranks": [
            {
              "sp": 1,
              "cat": 0,
              "level": 5,
              "effect": "Damage - 20%"
            },
            {
              "sp": 1,
              "cat": 0,
              "level": 13,
              "effect": "Damage - 25%"
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 22,
              "effect": "Damage - 30%"
            },
            {
              "sp": 3,
              "cat": 3,
              "level": 33,
              "effect": "Damage - 35%"
            },
            {
              "sp": 5,
              "cat": 6,
              "level": 46,
              "effect": "Damage - 50%"
            }
          ]
        },
        {
          "id": "toughness",
          "name": "Toughness",
          "type": "Support",
          "image": "assets/cards/dwarf-toughness.jpg",
          "desc": "Smaller attacks won't cause you to flinch",
          "ranks": [
            {
              "sp": 1,
              "cat": 0,
              "level": 12,
              "effect": "Resist 30 Damage"
            },
            {
              "sp": 1,
              "cat": 0,
              "level": 20,
              "effect": "耐えられるダメージ 45"
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 30,
              "effect": "Resist 60 Damage"
            },
            {
              "sp": 3,
              "cat": 3,
              "level": 41,
              "effect": "Resist 80 Damage"
            },
            {
              "sp": 5,
              "cat": 6,
              "level": 54,
              "effect": "Resist 120 Damage"
            }
          ]
        }
      ]
    },
    {
      "id": "elf",
      "name": "Elf",
      "image": "assets/classes/elf.jpg",
      "skills": [
        {
          "id": "power-shot",
          "name": "Power Shot",
          "type": "Bow and arrow",
          "image": "assets/cards/elf-power-shot.jpg",
          "desc": "Charge an arrow to unleash a powerful wind shot. Charge by Holding the special attack button and then release.",
          "ranks": [
            {
              "sp": 1,
              "cat": 0,
              "level": 1,
              "effect": "Power 210"
            },
            {
              "sp": 1,
              "cat": 0,
              "level": 5,
              "effect": "Power 220, Shockwave: 105%"
            },
            {
              "sp": 1,
              "cat": 3,
              "level": 11,
              "effect": "Power 230, Shockwave: 110%"
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 17,
              "effect": "Power 240, Shockwave: 115%"
            },
            {
              "sp": 2,
              "cat": 6,
              "level": 24,
              "effect": "Power 250, Shockwave: 120%"
            },
            {
              "sp": 3,
              "cat": 6,
              "level": 31,
              "effect": "Power 260, Shockwave: 125%"
            },
            {
              "sp": 3,
              "cat": 9,
              "level": 38,
              "effect": "Power 270, Shockwave: 130%"
            },
            {
              "sp": 4,
              "cat": 9,
              "level": 45,
              "effect": "Power 280, Shockwave: 135%"
            },
            {
              "sp": 4,
              "cat": 12,
              "level": 52,
              "effect": "Power 290, Shockwave: 140%"
            },
            {
              "sp": 6,
              "cat": 12,
              "level": 60,
              "effect": "Power 320, Shockwave: 170%"
            }
          ]
        },
        {
          "id": "rapid-fire",
          "name": "Rapid Fire",
          "type": "Bow and arrow",
          "image": "assets/cards/elf-rapid-fire.jpg",
          "desc": "Quickly release a volley of arrows. Number of arrows increases with skill level.",
          "ranks": [
            {
              "sp": 1,
              "cat": 0,
              "level": 1,
              "effect": "Arrows + 1"
            },
            {
              "sp": 2,
              "cat": 0,
              "level": 9,
              "effect": "Arrows + 2"
            },
            {
              "sp": 3,
              "cat": 3,
              "level": 18,
              "effect": "Arrows + 3"
            },
            {
              "sp": 5,
              "cat": 3,
              "level": 30,
              "effect": "Arrows + 4"
            }
          ]
        },
        {
          "id": "spacious-quiver",
          "name": "Spacious Quiver",
          "type": "Bow and arrow",
          "image": "assets/cards/elf-spacious-quiver.jpg",
          "desc": "Increases Arrow Capacity",
          "ranks": [
            {
              "sp": 1,
              "cat": 0,
              "level": 3,
              "effect": "Arrow Max + 2"
            },
            {
              "sp": 1,
              "cat": 0,
              "level": 12,
              "effect": "Arrow Max + 4"
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 23,
              "effect": "Arrow Max + 7"
            },
            {
              "sp": 3,
              "cat": 3,
              "level": 36,
              "effect": "Arrow Max + 10"
            },
            {
              "sp": 5,
              "cat": 6,
              "level": 50,
              "effect": "Arrow Max + 15"
            }
          ]
        },
        {
          "id": "impact-arrow",
          "name": "Impact Arrow",
          "type": "Bow and arrow",
          "image": "assets/cards/elf-impact-arrow.jpg",
          "desc": "Fire an arrow that produces a shockwave. Higher skill levels boost range and power.",
          "ranks": [
            {
              "sp": 1,
              "cat": 0,
              "level": 8,
              "effect": "Power 50"
            },
            {
              "sp": 1,
              "cat": 0,
              "level": 14,
              "effect": "Power 65, Shockwave Range: 105%"
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 20,
              "effect": "Power 80, Shockwave Range: 110%"
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 27,
              "effect": "Power 95, Shockwave Range: 115%"
            },
            {
              "sp": 3,
              "cat": 6,
              "level": 33,
              "effect": "Power 110, Shockwave Range: 120%"
            },
            {
              "sp": 3,
              "cat": 6,
              "level": 40,
              "effect": "Power 125, Shockwave Range: 125%"
            },
            {
              "sp": 5,
              "cat": 9,
              "level": 49,
              "effect": "Power 175, Shockwave Range: 145%"
            }
          ]
        },
        {
          "id": "clone-strikes",
          "name": "Clone Strikes",
          "type": "Bow and arrow",
          "image": "assets/cards/elf-clone-strikes.jpg",
          "desc": "Shoot more arrows when using crouched charge attacks and when shooting while dashing.",
          "ranks": [
            {
              "sp": 1,
              "cat": 0,
              "level": 15,
              "effect": "Shots + 1"
            },
            {
              "sp": 2,
              "cat": 0,
              "level": 26,
              "effect": "Shots + 2"
            },
            {
              "sp": 3,
              "cat": 3,
              "level": 39,
              "effect": "Shots + 3"
            },
            {
              "sp": 5,
              "cat": 3,
              "level": 53,
              "effect": "Shots + 4"
            }
          ]
        },
        {
          "id": "toxic-extract",
          "name": "Toxic Extract",
          "type": "Tools",
          "image": "assets/cards/elf-toxic-extract.jpg",
          "desc": "Use the Toxic Extract tool to grant poison properties to arrow and dagger attacks. (Use again to deactivate)",
          "ranks": [
            {
              "sp": 1,
              "cat": 0,
              "level": 1,
              "effect": "Uses 20"
            },
            {
              "sp": 1,
              "cat": 0,
              "level": 7,
              "effect": "Uses 25"
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 16,
              "effect": "Uses 30"
            },
            {
              "sp": 3,
              "cat": 3,
              "level": 25,
              "effect": "Uses 35"
            },
            {
              "sp": 5,
              "cat": 6,
              "level": 35,
              "effect": "Uses 50"
            }
          ]
        },
        {
          "id": "holdout-dagger",
          "name": "Holdout Dagger",
          "type": "Tools",
          "image": "assets/cards/elf-holdout-dagger.jpg",
          "desc": "Use the Holdout Dagger tool to produce a dagger to attack with.",
          "ranks": [
            {
              "sp": 1,
              "cat": 0,
              "level": 4,
              "effect": "Uses 3"
            },
            {
              "sp": 1,
              "cat": 0,
              "level": 10,
              "effect": "Uses 4"
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 19,
              "effect": "Uses 5"
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 30,
              "effect": "Uses 6"
            },
            {
              "sp": 3,
              "cat": 6,
              "level": 46,
              "effect": "Uses 9"
            }
          ]
        },
        {
          "id": "salamander-oil",
          "name": "Salamander Oil",
          "type": "Tools",
          "image": "assets/cards/elf-salamander-oil.jpg",
          "desc": "Use the Salamander Oil tool to grant fire properties to arrow and dagger attacks. (Use again to deactivate.)",
          "ranks": [
            {
              "sp": 1,
              "cat": 0,
              "level": 13,
              "effect": "Uses 20"
            },
            {
              "sp": 1,
              "cat": 0,
              "level": 22,
              "effect": "Uses 25"
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 33,
              "effect": "Uses 30"
            },
            {
              "sp": 3,
              "cat": 3,
              "level": 44,
              "effect": "Uses 35"
            },
            {
              "sp": 5,
              "cat": 6,
              "level": 57,
              "effect": "Uses 50"
            }
          ]
        },
        {
          "id": "elemental-lore",
          "name": "Elemental Lore",
          "type": "Supplemental",
          "image": "assets/cards/elf-elemental-lore.jpg",
          "desc": "Use spirit magic to attack. Activate by holding melee attack.",
          "ranks": [
            {
              "sp": 1,
              "cat": 0,
              "level": 1,
              "effect": "Enables Spirit magic use"
            },
            {
              "sp": 1,
              "cat": 0,
              "level": 6,
              "effect": "Damage + 20"
            },
            {
              "sp": 1,
              "cat": 3,
              "level": 11,
              "effect": "Damage + 30"
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 16,
              "effect": "Damage + 40"
            },
            {
              "sp": 2,
              "cat": 6,
              "level": 21,
              "effect": "Damage + 50"
            },
            {
              "sp": 2,
              "cat": 6,
              "level": 26,
              "effect": "Damage + 60"
            },
            {
              "sp": 3,
              "cat": 9,
              "level": 32,
              "effect": "Damage + 70"
            },
            {
              "sp": 3,
              "cat": 9,
              "level": 37,
              "effect": "Damage + 80"
            },
            {
              "sp": 4,
              "cat": 12,
              "level": 43,
              "effect": "Damage + 90"
            },
            {
              "sp": 5,
              "cat": 12,
              "level": 50,
              "effect": "Damage + 100"
            }
          ]
        },
        {
          "id": "deadly-boots",
          "name": "Deadly Boots",
          "type": "Supplemental",
          "image": "assets/cards/elf-deadly-boots.jpg",
          "desc": "Add your boots' DEF to kick attack power. Higher Skill levels increase this boost.",
          "ranks": [
            {
              "sp": 1,
              "cat": 0,
              "level": 1,
              "effect": "+ 50% boot defense as damage"
            },
            {
              "sp": 1,
              "cat": 0,
              "level": 7,
              "effect": "+ 75% boot defense as damage"
            },
            {
              "sp": 1,
              "cat": 3,
              "level": 12,
              "effect": "+ 100% boot defense as damage"
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 17,
              "effect": "+ 125% boot defense as damage"
            },
            {
              "sp": 2,
              "cat": 6,
              "level": 23,
              "effect": "+ 150% boot defense as damage"
            },
            {
              "sp": 3,
              "cat": 6,
              "level": 29,
              "effect": "+ 175% boot defense as damage"
            },
            {
              "sp": 3,
              "cat": 9,
              "level": 35,
              "effect": "+ 200% boot defense as damage"
            },
            {
              "sp": 4,
              "cat": 9,
              "level": 41,
              "effect": "+ 230% boot defense as damage"
            },
            {
              "sp": 4,
              "cat": 12,
              "level": 47,
              "effect": "+ 260% boot defense as damage"
            },
            {
              "sp": 6,
              "cat": 12,
              "level": 54,
              "effect": "+ 300% boot defense as damage"
            }
          ]
        },
        {
          "id": "backstab",
          "name": "Backstab",
          "type": "Supplemental",
          "image": "assets/cards/elf-backstab.jpg",
          "desc": "Increase damage when attacking an enemy from behind with a dagger.",
          "ranks": [
            {
              "sp": 1,
              "cat": 0,
              "level": 5,
              "effect": "+ 80% damage"
            },
            {
              "sp": 1,
              "cat": 0,
              "level": 10,
              "effect": "+ 100% damage"
            },
            {
              "sp": 1,
              "cat": 3,
              "level": 15,
              "effect": "+ 120% damage"
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 20,
              "effect": "+ 135% damage"
            },
            {
              "sp": 2,
              "cat": 6,
              "level": 25,
              "effect": "+ 155% damage"
            },
            {
              "sp": 3,
              "cat": 6,
              "level": 30,
              "effect": "+ 175% damage"
            },
            {
              "sp": 3,
              "cat": 9,
              "level": 36,
              "effect": "+ 195% damage"
            },
            {
              "sp": 4,
              "cat": 9,
              "level": 42,
              "effect": "+ 210% damage"
            },
            {
              "sp": 4,
              "cat": 12,
              "level": 48,
              "effect": "+ 230% damage"
            },
            {
              "sp": 5,
              "cat": 12,
              "level": 55,
              "effect": "+ 300% damage"
            }
          ]
        },
        {
          "id": "battle-hardened",
          "name": "Battle Hardened",
          "type": "Supplemental",
          "image": "assets/cards/elf-battle-hardened.jpg",
          "desc": "Reduce knockdown chance and damage taken while charging arrows.",
          "ranks": [
            {
              "sp": 1,
              "cat": 0,
              "level": 9,
              "effect": "- 20% damage taken, Knock down Res: 50"
            },
            {
              "sp": 1,
              "cat": 0,
              "level": 18,
              "effect": "- 25% damage taken, Knock down Res: 66"
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 28,
              "effect": "- 30% damage taken, Knock down Res: 75"
            },
            {
              "sp": 3,
              "cat": 3,
              "level": 39,
              "effect": "- 35% damage taken, Knock down Res: 80"
            },
            {
              "sp": 5,
              "cat": 6,
              "level": 51,
              "effect": "- 50% damage taken, Knock down Res: 83"
            }
          ]
        }
      ]
    },
    {
      "id": "sorceress",
      "name": "Sorceress",
      "image": "assets/classes/sorceress.jpg",
      "skills": [
        {
          "id": "mental-absorb",
          "name": "Mental Absorb",
          "type": "Support",
          "image": "assets/cards/sorceress-mental-absorb.jpg",
          "desc": "Gain MP with every enemy you defeat.",
          "ranks": [
            {
              "sp": 1,
              "cat": 0,
              "level": 1,
              "effect": "+ 15 MP"
            },
            {
              "sp": 1,
              "cat": 0,
              "level": 6,
              "effect": "MP回復量 18"
            },
            {
              "sp": 1,
              "cat": 3,
              "level": 11,
              "effect": "+ 21 MP"
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 16,
              "effect": "+ 24 MP"
            },
            {
              "sp": 2,
              "cat": 6,
              "level": 21,
              "effect": "+ 27 MP"
            },
            {
              "sp": 3,
              "cat": 6,
              "level": 27,
              "effect": "+ 30 MP"
            },
            {
              "sp": 3,
              "cat": 9,
              "level": 33,
              "effect": "+ 34 MP"
            },
            {
              "sp": 4,
              "cat": 9,
              "level": 39,
              "effect": "+ 38 MP"
            },
            {
              "sp": 4,
              "cat": 12,
              "level": 45,
              "effect": "+ 42 MP"
            },
            {
              "sp": 5,
              "cat": 12,
              "level": 51,
              "effect": "+ 50 MP"
            }
          ]
        },
        {
          "id": "extract",
          "name": "Extract",
          "type": "Support",
          "image": "assets/cards/sorceress-extract.jpg",
          "desc": "If your magic shot hits an enemy, you will recover MP.",
          "ranks": [
            {
              "sp": 1,
              "cat": 0,
              "level": 1,
              "effect": "+ 5 MP"
            },
            {
              "sp": 1,
              "cat": 0,
              "level": 7,
              "effect": "MP回復増加量 +7"
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 13,
              "effect": "+ 9 MP"
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 19,
              "effect": "+ 11 MP"
            },
            {
              "sp": 3,
              "cat": 6,
              "level": 26,
              "effect": "+ 13 MP"
            },
            {
              "sp": 3,
              "cat": 6,
              "level": 34,
              "effect": "+ 15 MP"
            },
            {
              "sp": 5,
              "cat": 9,
              "level": 42,
              "effect": "+ 20 MP"
            }
          ]
        },
        {
          "id": "concentrate",
          "name": "Concentrate",
          "type": "Support",
          "image": "assets/cards/sorceress-concentrate.jpg",
          "desc": "Increase MP charge speed when holding square.",
          "ranks": [
            {
              "sp": 1,
              "cat": 0,
              "level": 4,
              "effect": "+ 10%"
            },
            {
              "sp": 1,
              "cat": 0,
              "level": 10,
              "effect": "MPチャージ速度上昇率（%） 14"
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 17,
              "effect": "+ 18%"
            },
            {
              "sp": 3,
              "cat": 3,
              "level": 25,
              "effect": "+ 22%"
            },
            {
              "sp": 5,
              "cat": 6,
              "level": 35,
              "effect": "+ 30%"
            }
          ]
        },
        {
          "id": "spirit-up",
          "name": "Spirit Up",
          "type": "Support",
          "image": "assets/cards/sorceress-spirit-up.jpg",
          "desc": "Increase maximum MP.",
          "ranks": [
            {
              "sp": 1,
              "cat": 0,
              "level": 9,
              "effect": "+ 30"
            },
            {
              "sp": 1,
              "cat": 0,
              "level": 18,
              "effect": "MP最大値増加 +50"
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 28,
              "effect": "+ 70"
            },
            {
              "sp": 3,
              "cat": 3,
              "level": 38,
              "effect": "+ 100"
            },
            {
              "sp": 5,
              "cat": 6,
              "level": 49,
              "effect": "+ 150"
            }
          ]
        },
        {
          "id": "ice-prison",
          "name": "Ice Prison",
          "type": "Support",
          "image": "assets/cards/sorceress-ice-prison.jpg",
          "desc": "Spell: Ice Prison- Cast to encase your enemies in ice.",
          "ranks": [
            {
              "sp": 1,
              "cat": 0,
              "level": 1,
              "effect": "Uses 5, Power 50, Duration 8 secs"
            },
            {
              "sp": 3,
              "cat": 3,
              "level": 14,
              "effect": "使用回数 7 / 威力 63 / 持続時間（秒） 12"
            },
            {
              "sp": 5,
              "cat": 6,
              "level": 30,
              "effect": "Uses 9, Power 75, Duration 20 secs"
            }
          ]
        },
        {
          "id": "protection",
          "name": "Protection",
          "type": "Support",
          "image": "assets/cards/sorceress-protection.jpg",
          "desc": "Spell: Protection- Cast to magically shield all your allies.",
          "ranks": [
            {
              "sp": 1,
              "cat": 0,
              "level": 5,
              "effect": "Uses 3, -25% damage, Duration 20 secs"
            },
            {
              "sp": 1,
              "cat": 0,
              "level": 13,
              "effect": "使用回数 3 / 持続時間（秒） 24 / ダメージ軽減率（%） 30"
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 22,
              "effect": "Uses 4, -35% damage, Duration 28 secs"
            },
            {
              "sp": 3,
              "cat": 3,
              "level": 33,
              "effect": "Uses 4, -40% damage, Duration 32 secs"
            },
            {
              "sp": 5,
              "cat": 6,
              "level": 45,
              "effect": "Uses 5, -50% damage, Duration 40 secs"
            }
          ]
        },
        {
          "id": "gravity",
          "name": "Gravity",
          "type": "Support",
          "image": "assets/cards/sorceress-gravity.jpg",
          "desc": "Spell: Gravity - Cast to create a gravity field that pulls in enemies.",
          "ranks": [
            {
              "sp": 1,
              "cat": 0,
              "level": 11,
              "effect": "Uses 3, 5 secs, Power 10"
            },
            {
              "sp": 3,
              "cat": 0,
              "level": 24,
              "effect": "使用回数 5 / 威力 16 / 吸引力 750 / 持続時間（秒） 10"
            },
            {
              "sp": 5,
              "cat": 3,
              "level": 40,
              "effect": "Uses 8, 15 secs, Power 25"
            }
          ]
        },
        {
          "id": "thunderhead",
          "name": "Thunderhead",
          "type": "Attack",
          "image": "assets/cards/sorceress-thunderhead.jpg",
          "desc": "Spell: Thunderhead - Cast to summon a small cloud that will attack foes with lightning.",
          "ranks": [
            {
              "sp": 1,
              "cat": 0,
              "level": 1,
              "effect": "Uses 3, 20 secs, Power 80"
            },
            {
              "sp": 1,
              "cat": 0,
              "level": 6,
              "effect": "使用回数 3 / 威力 92 / 持続時間（秒） 22 / 発生間隔（フレーム） 57"
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 12,
              "effect": "Uses 4, 24 secs, Power 104"
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 18,
              "effect": "Uses 4, 26 secs, Power 116"
            },
            {
              "sp": 3,
              "cat": 6,
              "level": 25,
              "effect": "Uses 5, 28 secs, Power 128"
            },
            {
              "sp": 3,
              "cat": 6,
              "level": 32,
              "effect": "Uses 5, 30 secs, Power 140"
            },
            {
              "sp": 5,
              "cat": 9,
              "level": 41,
              "effect": "Uses 7, 32 secs, Power 160"
            }
          ]
        },
        {
          "id": "rock-press",
          "name": "Rock Press",
          "type": "Attack",
          "image": "assets/cards/sorceress-rock-press.jpg",
          "desc": "Spell: Rock Crusher - Cast to create a boulder to crush foes and stun nearby enemies.",
          "ranks": [
            {
              "sp": 1,
              "cat": 0,
              "level": 7,
              "effect": "Uses 5, Power 350"
            },
            {
              "sp": 1,
              "cat": 0,
              "level": 13,
              "effect": "使用回数 5 / 威力 420"
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 20,
              "effect": "Uses 6, Power 490"
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 27,
              "effect": "Uses 6, Power 560"
            },
            {
              "sp": 3,
              "cat": 6,
              "level": 35,
              "effect": "Uses 7, Power 665"
            },
            {
              "sp": 3,
              "cat": 6,
              "level": 44,
              "effect": "Uses 7, Power 770"
            },
            {
              "sp": 5,
              "cat": 9,
              "level": 53,
              "effect": "Uses 9, Power 875"
            }
          ]
        },
        {
          "id": "blizzard",
          "name": "Blizzard",
          "type": "Attack",
          "image": "assets/cards/sorceress-blizzard.jpg",
          "desc": "Spell: Blizzard - Cast to call forth a blizzard which will freeze enemies.",
          "ranks": [
            {
              "sp": 1,
              "cat": 0,
              "level": 14,
              "effect": "Uses 3, 4 secs, Power 35"
            },
            {
              "sp": 1,
              "cat": 0,
              "level": 23,
              "effect": "使用回数 3 / 威力 40 / 持続時間（秒） 5"
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 34,
              "effect": "Uses 4, 6 secs, Power 42"
            },
            {
              "sp": 3,
              "cat": 3,
              "level": 46,
              "effect": "Uses 4, 7 secs, Power 44"
            },
            {
              "sp": 5,
              "cat": 6,
              "level": 58,
              "effect": "Uses 5, 10 secs, Power 50"
            }
          ]
        },
        {
          "id": "animate-skeleton",
          "name": "Animate Skeleton",
          "type": "Special",
          "image": "assets/cards/sorceress-animate-skeleton.jpg",
          "desc": "Create skeletal allies. (Press square near bones.）No more than 4 skeletons per party can be active at any time reguardless of skill levels.",
          "ranks": [
            {
              "sp": 1,
              "cat": 0,
              "level": 1,
              "effect": "1 Skeleton Max, Skeleton Lvl =50% Player Lvl"
            },
            {
              "sp": 1,
              "cat": 0,
              "level": 8,
              "effect": "スケルトンのレベル（プレイヤーレベルのn%） 60 / 最大召喚数 2"
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 16,
              "effect": "2 Skeleton Max, Skeleton Lvl =70% Player Lvl"
            },
            {
              "sp": 3,
              "cat": 3,
              "level": 25,
              "effect": "3 Skeleton Max, Skeleton Lvl =80% Player Lvl"
            },
            {
              "sp": 5,
              "cat": 6,
              "level": 36,
              "effect": "4 Skeleton Max, Skeleton Lvl =100% Player Lvl"
            }
          ]
        },
        {
          "id": "levitation",
          "name": "Levitation",
          "type": "Special",
          "image": "assets/cards/sorceress-levitation.jpg",
          "desc": "Enable witch flight. (Double jump and press ×.）",
          "ranks": [
            {
              "sp": 1,
              "cat": 0,
              "level": 1,
              "effect": "Damage while levitating + 20%"
            },
            {
              "sp": 3,
              "cat": 0,
              "level": 14,
              "effect": "飛行時間（フレーム） 20 / 空中魔法のダメージ上昇率（%） 35"
            },
            {
              "sp": 5,
              "cat": 3,
              "level": 29,
              "effect": "Damage while levitating + 50%"
            }
          ]
        },
        {
          "id": "create-food",
          "name": "Create Food",
          "type": "Special",
          "image": "assets/cards/sorceress-create-food.jpg",
          "desc": "Spell: Create Food - Cast to create nutritious food, expendable weapons , and bones.",
          "ranks": [
            {
              "sp": 1,
              "cat": 0,
              "level": 3,
              "effect": "Uses 5"
            },
            {
              "sp": 1,
              "cat": 0,
              "level": 9,
              "effect": "使用回数 5 / 生成される個数 5 / スキルレベル（ショットから取得するよう 2"
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 17,
              "effect": "Uses 7"
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 26,
              "effect": "Uses 7"
            },
            {
              "sp": 4,
              "cat": 6,
              "level": 35,
              "effect": "Uses 9"
            }
          ]
        },
        {
          "id": "curse",
          "name": "Curse",
          "type": "Special",
          "image": "assets/cards/sorceress-curse.jpg",
          "desc": "Spell: Curse - Cast to curse your enemies to live as frogs.",
          "ranks": [
            {
              "sp": 1,
              "cat": 0,
              "level": 6,
              "effect": "Uses 5, Foes Affected 1"
            },
            {
              "sp": 3,
              "cat": 0,
              "level": 16,
              "effect": "使用回数 7 / 発生数 2"
            },
            {
              "sp": 5,
              "cat": 3,
              "level": 31,
              "effect": "Uses 9, Foes Affected 3"
            }
          ]
        },
        {
          "id": "petrification",
          "name": "Petrification",
          "type": "Special",
          "image": "assets/cards/sorceress-petrification.jpg",
          "desc": "Spell: Petrification - Cast to turn your enemies to stone.",
          "ranks": [
            {
              "sp": 1,
              "cat": 0,
              "level": 15,
              "effect": "Uses 3, 5 seconds"
            },
            {
              "sp": 1,
              "cat": 0,
              "level": 22,
              "effect": "使用回数 3 / 持続時間（秒） 6"
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 29,
              "effect": "Uses 4, 7 seconds"
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 36,
              "effect": "Uses 4, 8 seconds"
            },
            {
              "sp": 3,
              "cat": 6,
              "level": 43,
              "effect": "Uses 5, 9 seconds"
            },
            {
              "sp": 3,
              "cat": 6,
              "level": 51,
              "effect": "Uses 5, 10 seconds"
            },
            {
              "sp": 5,
              "cat": 9,
              "level": 60,
              "effect": "Uses 7, 15 seconds"
            }
          ]
        }
      ]
    },
    {
      "id": "wizard",
      "name": "Wizard",
      "image": "assets/classes/wizard.jpg",
      "skills": [
        {
          "id": "concentrate",
          "name": "Concentrate",
          "type": "Support",
          "image": "assets/cards/wizard-concentrate.jpg",
          "desc": "Increase MP charge speed when holding square.",
          "ranks": [
            {
              "sp": 1,
              "cat": 0,
              "level": 1,
              "effect": "+ 10%"
            },
            {
              "sp": 1,
              "cat": 0,
              "level": 6,
              "effect": "MPチャージ速度上昇率（%） 14"
            },
            {
              "sp": 1,
              "cat": 3,
              "level": 11,
              "effect": "+ 18%"
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 16,
              "effect": "+ 22%"
            },
            {
              "sp": 2,
              "cat": 6,
              "level": 21,
              "effect": "+ 26%"
            },
            {
              "sp": 3,
              "cat": 6,
              "level": 27,
              "effect": "+ 30%"
            },
            {
              "sp": 3,
              "cat": 9,
              "level": 33,
              "effect": "+ 34%"
            },
            {
              "sp": 4,
              "cat": 9,
              "level": 39,
              "effect": "+ 38%"
            },
            {
              "sp": 4,
              "cat": 12,
              "level": 45,
              "effect": "+ 42%"
            },
            {
              "sp": 5,
              "cat": 12,
              "level": 51,
              "effect": "+ 50%"
            }
          ]
        },
        {
          "id": "extract",
          "name": "Extract",
          "type": "Support",
          "image": "assets/cards/wizard-extract.jpg",
          "desc": "If your magic shot hits an enemy, you will recover MP.",
          "ranks": [
            {
              "sp": 1,
              "cat": 0,
              "level": 1,
              "effect": "+ 5 MP"
            },
            {
              "sp": 1,
              "cat": 0,
              "level": 7,
              "effect": "MP回復増加量 +7"
            },
            {
              "sp": 1,
              "cat": 3,
              "level": 13,
              "effect": "+ 9 MP"
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 19,
              "effect": "+ 11 MP"
            },
            {
              "sp": 2,
              "cat": 6,
              "level": 26,
              "effect": "+ 13 MP"
            },
            {
              "sp": 3,
              "cat": 6,
              "level": 34,
              "effect": "+ 15 MP"
            },
            {
              "sp": 4,
              "cat": 9,
              "level": 42,
              "effect": "+ 20 MP"
            }
          ]
        },
        {
          "id": "mental-absorb",
          "name": "Mental Absorb",
          "type": "Support",
          "image": "assets/cards/wizard-mental-absorb.jpg",
          "desc": "Gain MP with every enemy you defeat.",
          "ranks": [
            {
              "sp": 1,
              "cat": 0,
              "level": 4,
              "effect": "+ 15 MP"
            },
            {
              "sp": 1,
              "cat": 0,
              "level": 10,
              "effect": "MP回復量 18"
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 17,
              "effect": "+ 21 MP"
            },
            {
              "sp": 3,
              "cat": 3,
              "level": 25,
              "effect": "+ 24 MP"
            },
            {
              "sp": 5,
              "cat": 6,
              "level": 35,
              "effect": "+ 30 MP"
            }
          ]
        },
        {
          "id": "magic-point-up",
          "name": "Magic Point Up",
          "type": "Support",
          "image": "assets/cards/wizard-magic-point-up.jpg",
          "desc": "Increase maximum MP.",
          "ranks": [
            {
              "sp": 1,
              "cat": 0,
              "level": 9,
              "effect": "+ 30"
            },
            {
              "sp": 1,
              "cat": 0,
              "level": 18,
              "effect": "MP最大値増加 +50"
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 28,
              "effect": "+ 70"
            },
            {
              "sp": 3,
              "cat": 3,
              "level": 38,
              "effect": "+ 100"
            },
            {
              "sp": 5,
              "cat": 6,
              "level": 49,
              "effect": "+ 150"
            }
          ]
        },
        {
          "id": "fire-gate",
          "name": "Fire Gate",
          "type": "Support",
          "image": "assets/cards/wizard-fire-gate.jpg",
          "desc": "Spell: Fire Ward - Cast to create a magic circle which grants fire protection.",
          "ranks": [
            {
              "sp": 1,
              "cat": 0,
              "level": 8,
              "effect": "3 Uses, 15 Seconds, Damage Dealt + 20%"
            },
            {
              "sp": 3,
              "cat": 3,
              "level": 24,
              "effect": "使用回数 5 / 持続時間（秒） 20 / 炎ダメージ増加（%） 35 / 効果範囲（%） 150"
            },
            {
              "sp": 5,
              "cat": 6,
              "level": 40,
              "effect": "7 Uses, 30 Seconds, Damage Dealt + 50%, AoE + 100%"
            }
          ]
        },
        {
          "id": "blaze",
          "name": "Blaze",
          "type": "Attack",
          "image": "assets/cards/wizard-blaze.jpg",
          "desc": "Spell: Blaze - Cast to create long-burning flames. Small AoE, devastating to stationary enemies.",
          "ranks": [
            {
              "sp": 1,
              "cat": 0,
              "level": 1,
              "effect": "3 Uses, Power 25"
            },
            {
              "sp": 1,
              "cat": 0,
              "level": 6,
              "effect": "使用回数 4 / 威力 30"
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 12,
              "effect": "5 Uses, Power 35"
            },
            {
              "sp": 3,
              "cat": 3,
              "level": 20,
              "effect": "6 Uses, Power 40"
            },
            {
              "sp": 5,
              "cat": 6,
              "level": 29,
              "effect": "9 Uses, Power 50"
            }
          ]
        },
        {
          "id": "storm",
          "name": "Storm",
          "type": "Attack",
          "image": "assets/cards/wizard-storm.jpg",
          "desc": "Spell: Storm - Cast to summon a tornado which will slash enemies. Very large AoE.",
          "ranks": [
            {
              "sp": 1,
              "cat": 0,
              "level": 1,
              "effect": "3 Uses, Power 10"
            },
            {
              "sp": 1,
              "cat": 0,
              "level": 7,
              "effect": "使用回数 3 / 威力 12"
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 14,
              "effect": "4 Uses, Power 14"
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 22,
              "effect": "4 Uses, Power 16"
            },
            {
              "sp": 3,
              "cat": 6,
              "level": 31,
              "effect": "5 Uses, Power 18"
            },
            {
              "sp": 3,
              "cat": 6,
              "level": 41,
              "effect": "6 Uses, Power 20"
            },
            {
              "sp": 5,
              "cat": 9,
              "level": 52,
              "effect": "9 Uses, Power 25"
            }
          ]
        },
        {
          "id": "flame-burst",
          "name": "Flame Burst",
          "type": "Attack",
          "image": "assets/cards/wizard-flame-burst.jpg",
          "desc": "Spell: Flame Burst - Cast to raze everything in front of you.",
          "ranks": [
            {
              "sp": 1,
              "cat": 0,
              "level": 3,
              "effect": "3 Uses, Power 30"
            },
            {
              "sp": 1,
              "cat": 0,
              "level": 9,
              "effect": "使用回数 3 / 威力 35"
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 16,
              "effect": "4 Uses, Power 39"
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 23,
              "effect": "4 Uses, Power 44"
            },
            {
              "sp": 3,
              "cat": 6,
              "level": 32,
              "effect": "5 Uses, Power 45"
            },
            {
              "sp": 3,
              "cat": 6,
              "level": 43,
              "effect": "6 Uses, Power 50"
            },
            {
              "sp": 5,
              "cat": 9,
              "level": 56,
              "effect": "9 Uses, Power 60"
            }
          ]
        },
        {
          "id": "thunder-struck",
          "name": "Thunder Struck",
          "type": "Attack",
          "image": "assets/cards/wizard-thunder-struck.jpg",
          "desc": "Spell: Thunderbolt - Cast to summon lightning and stun enemies.",
          "ranks": [
            {
              "sp": 1,
              "cat": 0,
              "level": 7,
              "effect": "Uses 3, Power 40"
            },
            {
              "sp": 1,
              "cat": 0,
              "level": 12,
              "effect": "使用回数 3 / 威力 46"
            },
            {
              "sp": 1,
              "cat": 3,
              "level": 17,
              "effect": "Uses 3, Power 52"
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 22,
              "effect": "Uses 4, Power 58"
            },
            {
              "sp": 2,
              "cat": 6,
              "level": 28,
              "effect": "Uses 4, Power 64"
            },
            {
              "sp": 3,
              "cat": 6,
              "level": 34,
              "effect": "Uses 4, Power 70"
            },
            {
              "sp": 3,
              "cat": 9,
              "level": 40,
              "effect": "Uses 5, Power 76"
            },
            {
              "sp": 4,
              "cat": 9,
              "level": 46,
              "effect": "Uses 5, Power 82"
            },
            {
              "sp": 4,
              "cat": 12,
              "level": 53,
              "effect": "Uses 5, Power 88"
            },
            {
              "sp": 5,
              "cat": 12,
              "level": 60,
              "effect": "Uses 7, Power 110"
            }
          ]
        },
        {
          "id": "meteor-swarm",
          "name": "Meteor Swarm",
          "type": "Attack",
          "image": "assets/cards/wizard-meteor-swarm.jpg",
          "desc": "Spell: Meteor Swarm - Cast a grand magic that calls down meteors from the heavens. Long cast time, Heavy Damage",
          "ranks": [
            {
              "sp": 3,
              "cat": 0,
              "level": 15,
              "effect": "3 Uses, 3 Meteors, Power 1200"
            },
            {
              "sp": 4,
              "cat": 3,
              "level": 30,
              "effect": "使用回数 3 / 威力 1350 / 隕石の個数 4"
            },
            {
              "sp": 5,
              "cat": 6,
              "level": 50,
              "effect": "3 Uses, 5 Meteors, Power 1500"
            }
          ]
        },
        {
          "id": "create-golem",
          "name": "Create Golem",
          "type": "Special",
          "image": "assets/cards/wizard-create-golem.jpg",
          "desc": "Create Golems. (Press square near wooden boxes/barrels.)",
          "ranks": [
            {
              "sp": 1,
              "cat": 0,
              "level": 1,
              "effect": "Golem 50% of player level"
            },
            {
              "sp": 1,
              "cat": 0,
              "level": 8,
              "effect": "ゴーレムのレベル（プレイヤーレベルのn%） 60 / 連続使用時の強化上限（回） 1"
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 16,
              "effect": "Golem 70% of player level, 2 enhancments through addition wood."
            },
            {
              "sp": 3,
              "cat": 3,
              "level": 25,
              "effect": "Golem 80% of player level, 3 enhancments through addition wood."
            },
            {
              "sp": 5,
              "cat": 6,
              "level": 36,
              "effect": "Golem 100% of player level, 3 enhancments through addition wood."
            }
          ]
        },
        {
          "id": "levitation",
          "name": "Levitation",
          "type": "Special",
          "image": "assets/cards/wizard-levitation.jpg",
          "desc": "Enable witch flight. (Double jump and press ×.）",
          "ranks": [
            {
              "sp": 1,
              "cat": 0,
              "level": 1,
              "effect": "Magic Dealt damage +20% while in the air"
            },
            {
              "sp": 3,
              "cat": 0,
              "level": 14,
              "effect": "浮遊時間（秒） 3 / 空中魔法のダメージ上昇率（%） 35"
            },
            {
              "sp": 5,
              "cat": 3,
              "level": 29,
              "effect": "Magic Dealt damage +50% while in the air"
            }
          ]
        },
        {
          "id": "slow",
          "name": "Slow",
          "type": "Special",
          "image": "assets/cards/wizard-slow.jpg",
          "desc": "Spell: Slow - Cast to create a magic circle that slows enemy movements.",
          "ranks": [
            {
              "sp": 1,
              "cat": 0,
              "level": 5,
              "effect": "Uses 4, Speed Reduction 60%"
            },
            {
              "sp": 1,
              "cat": 0,
              "level": 11,
              "effect": "使用回数 5 / 効果範囲（%） 105 / 速度低下率（%） 65 / 持続時間（フレーム） 900"
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 18,
              "effect": "Uses 6, Speed Reduction 70%, AoE + 10%"
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 26,
              "effect": "Uses 7, Speed Reduction 75%, AoE + 20%"
            },
            {
              "sp": 4,
              "cat": 6,
              "level": 35,
              "effect": "Uses 9, Speed Reduction 85%, AoE + 30%"
            }
          ]
        },
        {
          "id": "extinction",
          "name": "Extinction",
          "type": "Special",
          "image": "assets/cards/wizard-extinction.jpg",
          "desc": "Spell: Extinction - Cast to make one enemy cease to exist. Ineffective on bosses. If used carefully, it can catch multiple enemies.",
          "ranks": [
            {
              "sp": 1,
              "cat": 0,
              "level": 13,
              "effect": "Uses 3"
            },
            {
              "sp": 1,
              "cat": 0,
              "level": 21,
              "effect": "使用回数 4"
            },
            {
              "sp": 2,
              "cat": 3,
              "level": 30,
              "effect": "Uses 5"
            },
            {
              "sp": 3,
              "cat": 3,
              "level": 39,
              "effect": "Uses 6"
            },
            {
              "sp": 5,
              "cat": 6,
              "level": 48,
              "effect": "Uses 9"
            }
          ]
        }
      ]
    }
  ],
  "common": [
    {
      "id": "slide-attack",
      "name": "Slide Attack",
      "type": "Common",
      "image": "assets/cards/common-slide-attack.jpg",
      "desc": "Increased chance of taking enemy downwhen sliding (Down + Square).",
      "ranks": [
        {
          "sp": 1,
          "cat": 0,
          "level": 1,
          "effect": "Power 30, Knockback + 30%"
        },
        {
          "sp": 1,
          "cat": 0,
          "level": 10,
          "effect": "Power 34, Knockback + 40%"
        },
        {
          "sp": 2,
          "cat": 3,
          "level": 20,
          "effect": "Power 40, Knockback + 55%"
        },
        {
          "sp": 3,
          "cat": 3,
          "level": 31,
          "effect": "Power 46, Knockback + 70%"
        },
        {
          "sp": 4,
          "cat": 6,
          "level": 40,
          "effect": "Power 60, Knockback + 100%"
        }
      ]
    },
    {
      "id": "wealth-to-health",
      "name": "Wealth to Health",
      "type": "Common",
      "image": "assets/cards/common-wealth-to-health.jpg",
      "desc": "Recover HP when picking up coins.",
      "ranks": [
        {
          "sp": 1,
          "cat": 0,
          "level": 1,
          "effect": "HP Recovered Per Coin: 2"
        },
        {
          "sp": 1,
          "cat": 0,
          "level": 5,
          "effect": "HP Recovered Per Coin: 3"
        },
        {
          "sp": 2,
          "cat": 3,
          "level": 14,
          "effect": "HP Recovered Per Coin: 5"
        },
        {
          "sp": 3,
          "cat": 3,
          "level": 27,
          "effect": "HP Recovered Per Coin: 7"
        },
        {
          "sp": 4,
          "cat": 6,
          "level": 42,
          "effect": "HP Recovered Per Coin: 10"
        }
      ]
    },
    {
      "id": "money-is-power",
      "name": "Money is Power",
      "type": "Common",
      "image": "assets/cards/common-money-is-power.jpg",
      "desc": "Picking up coins adds to your score.",
      "ranks": [
        {
          "sp": 1,
          "cat": 0,
          "level": 1,
          "effect": "+10 Per Coin"
        },
        {
          "sp": 1,
          "cat": 0,
          "level": 8,
          "effect": "+20 Per Coin"
        },
        {
          "sp": 2,
          "cat": 3,
          "level": 17,
          "effect": "+40 Per Coin"
        },
        {
          "sp": 3,
          "cat": 3,
          "level": 29,
          "effect": "+60 Per Coin"
        },
        {
          "sp": 4,
          "cat": 6,
          "level": 43,
          "effect": "+100 Per Coin"
        }
      ]
    },
    {
      "id": "vitality-boost",
      "name": "Vitality Boost",
      "type": "Common",
      "image": "assets/cards/common-vitality-boost.jpg",
      "desc": "Increases your max HP.",
      "ranks": [
        {
          "sp": 1,
          "cat": 0,
          "level": 1,
          "effect": "Max HP + 20"
        },
        {
          "sp": 1,
          "cat": 0,
          "level": 7,
          "effect": "Max HP + 35"
        },
        {
          "sp": 1,
          "cat": 3,
          "level": 13,
          "effect": "Max HP + 50"
        },
        {
          "sp": 2,
          "cat": 3,
          "level": 19,
          "effect": "Max HP + 65"
        },
        {
          "sp": 2,
          "cat": 6,
          "level": 25,
          "effect": "Max HP + 80"
        },
        {
          "sp": 3,
          "cat": 6,
          "level": 31,
          "effect": "Max HP + 100"
        },
        {
          "sp": 3,
          "cat": 9,
          "level": 38,
          "effect": "Max HP + 120"
        },
        {
          "sp": 4,
          "cat": 9,
          "level": 45,
          "effect": "Max HP + 145"
        },
        {
          "sp": 4,
          "cat": 12,
          "level": 52,
          "effect": "Max HP + 170"
        },
        {
          "sp": 6,
          "cat": 12,
          "level": 59,
          "effect": "Max HP + 200"
        }
      ]
    },
    {
      "id": "nutritionist",
      "name": "Nutritionist",
      "type": "Common",
      "image": "assets/cards/common-nutritionist.jpg",
      "desc": "Increases the healing effectiveness of food.",
      "ranks": [
        {
          "sp": 1,
          "cat": 0,
          "level": 3,
          "effect": "Recovery + 20%"
        },
        {
          "sp": 1,
          "cat": 0,
          "level": 11,
          "effect": "Recovery + 25%"
        },
        {
          "sp": 2,
          "cat": 3,
          "level": 24,
          "effect": "Recovery + 30%"
        },
        {
          "sp": 3,
          "cat": 3,
          "level": 37,
          "effect": "Recovery + 35%"
        },
        {
          "sp": 4,
          "cat": 6,
          "level": 51,
          "effect": "Recovery + 50%"
        }
      ]
    },
    {
      "id": "maintenance",
      "name": "Maintenance",
      "type": "Common",
      "image": "assets/cards/common-maintenance.jpg",
      "desc": "Grants a chance that using a temporary weapon won't decrease its",
      "ranks": [
        {
          "sp": 1,
          "cat": 0,
          "level": 6,
          "effect": "20% Chance of Not Depleting"
        },
        {
          "sp": 1,
          "cat": 0,
          "level": 13,
          "effect": "25% Chance of Not Depleting"
        },
        {
          "sp": 2,
          "cat": 3,
          "level": 23,
          "effect": "30% Chance of Not Depleting"
        },
        {
          "sp": 3,
          "cat": 3,
          "level": 34,
          "effect": "35% Chance of Not Depleting"
        },
        {
          "sp": 4,
          "cat": 6,
          "level": 47,
          "effect": "50% Chance of Not Depleting"
        }
      ]
    },
    {
      "id": "adroit-hands",
      "name": "Adroit Hands",
      "type": "Common",
      "image": "assets/cards/common-adroit-hands.jpg",
      "desc": "Reduces cooldown time in between using items.",
      "ranks": [
        {
          "sp": 1,
          "cat": 0,
          "level": 9,
          "effect": "-10% Cooldown Time"
        },
        {
          "sp": 1,
          "cat": 0,
          "level": 16,
          "effect": "-15% Cooldown Time"
        },
        {
          "sp": 2,
          "cat": 3,
          "level": 22,
          "effect": "-20% Cooldown Time"
        },
        {
          "sp": 2,
          "cat": 3,
          "level": 29,
          "effect": "-25% Cooldown Time"
        },
        {
          "sp": 3,
          "cat": 6,
          "level": 36,
          "effect": "-30% Cooldown Time"
        },
        {
          "sp": 3,
          "cat": 6,
          "level": 44,
          "effect": "-35% Cooldown Time"
        },
        {
          "sp": 5,
          "cat": 9,
          "level": 53,
          "effect": "-50% Cooldown Time"
        }
      ]
    },
    {
      "id": "evasion",
      "name": "Evasion",
      "type": "Common",
      "image": "assets/cards/common-evasion.jpg",
      "desc": "Increases the number of times you can evade.",
      "ranks": [
        {
          "sp": 2,
          "cat": 0,
          "level": 12,
          "effect": "Continous Evade +1"
        },
        {
          "sp": 3,
          "cat": 3,
          "level": 32,
          "effect": "Continous Evade +2"
        },
        {
          "sp": 4,
          "cat": 6,
          "level": 52,
          "effect": "Continous Evade +3"
        }
      ]
    },
    {
      "id": "deep-pockets",
      "name": "Deep Pockets",
      "type": "Common",
      "image": "assets/cards/common-deep-pockets.jpg",
      "desc": "Increases the number of slots in Bags.",
      "ranks": [
        {
          "sp": 2,
          "cat": 0,
          "level": 15,
          "effect": "Total Bag Slots = 8"
        },
        {
          "sp": 4,
          "cat": 3,
          "level": 30,
          "effect": "Total Bag Slots = 9"
        },
        {
          "sp": 6,
          "cat": 6,
          "level": 50,
          "effect": "Total Bag Slots = 10"
        }
      ]
    }
  ]
};
