export const decks = [
  "Red Deck", "Blue Deck", "Yellow Deck", "Checkered Deck", 
  "Ghost Deck", "Plasma Deck", "Abandoned Deck"
];

export const stakes = [
  "White Stake", "Red Stake", "Green Stake", "Black Stake", 
  "Blue Stake", "Purple Stake", "Orange Stake", "Gold Stake"
];

const baseUrl = "https://raw.githubusercontent.com/Azyzraissi/Balatro-Compendium/main/assets/jokers";

const jokerImages = {
  Blueprint: `${baseUrl}/blueprint.png`,
  Brainstorm: `${baseUrl}/brainstorm.png`,
  Baron: `${baseUrl}/braon.png`,
  Mime: `${baseUrl}/mime.png`,
  Bloodstone: `${baseUrl}/bloodstone.png`,
  Stuntman: `${baseUrl}/stuntman.png`,
  BurntJoker: `${baseUrl}/burning_joker.png`,
  Bull: `${baseUrl}/bull.png`,
  Castle: `${baseUrl}/castle.png`,
  RideTheBus: `${baseUrl}/ride_the_bus.png`,
  GreenJoker: `${baseUrl}/green_joker.png`,
  Vagabond: `${baseUrl}/vagabond.png`,
  Supernova: `${baseUrl}/supernova.png`,
  SpaceJoker: `${baseUrl}/space_joker.png`,
  Photograph: `${baseUrl}/photograph.png`,
  HangingChad: `${baseUrl}/hanging_chad.png`
};

export function getStrategies(deck, stake) {
  const isHighStake = ["Purple Stake", "Orange Stake", "Gold Stake"].includes(stake);
  
  let plans = [];

  if (deck === "Checkered Deck") {
    plans.push({
      title: "Plan A: Flush Dominance",
      description: "Exploit the Spades/Hearts only deck. Flushes are extremely easy to make natively.",
      bulletPoints: [
        "Play Flushes early and use Jupiter planet cards constantly.",
        "Transition to enhanced cards (Glass/Steel) of a specific suit.",
        "Look for Bloodstone (Hearts) or Onyx Agate (Clubs) depending on tarot shifting."
      ],
      bestHands: [ { name: "Flush", level: 3, chips: 35, mult: 4 } ],
      bestCards: [ { rank: "K", suit: "Spades" }, { rank: "Q", suit: "Hearts" } ],
      planets: ["Jupiter"],
      tarots: ["Death", "Sun"],
      jokers: [ { name: "Bloodstone", img: jokerImages.Bloodstone }, { name: "Blueprint", img: jokerImages.Blueprint }, { name: "Brainstorm", img: jokerImages.Brainstorm } ]
    });
    plans.push({
      title: "Plan B: Straight Flush / Royal Flush",
      description: "With only 2 suits, Straight Flushes become a reliable high-scoring hand.",
      bulletPoints: [
        "Use Death and Strength cards to clump your ranks together.",
        "Neptune planet cards give huge base score boosts.",
        "Shortcut Joker can make this trivial."
      ],
      bestHands: [ { name: "St. Flush", level: 2, chips: 100, mult: 8 } ],
      bestCards: [ { rank: "A", suit: "Spades" }, { rank: "K", suit: "Spades" } ],
      planets: ["Neptune"],
      tarots: ["Strength", "Death"],
      jokers: [ { name: "Supernova", img: jokerImages.Supernova }, { name: "Blueprint", img: jokerImages.Blueprint } ]
    });
  } else if (deck === "Plasma Deck") {
    plans.push({
      title: "Plan A: Raw Chip Scaling",
      description: "Because Chips and Mult balance out, raw Chips are incredibly powerful early to mid-game.",
      bulletPoints: [
        "Grab Stuntman, Bull, or Castle immediately. They carry you through Ante 6 alone.",
        "Focus on leveling any easy hand type; High Card works perfectly here.",
        "Late game, transition into heavy X-Mult to survive."
      ],
      bestHands: [ { name: "High Card", level: 5, chips: 5, mult: 1 } ],
      bestCards: [ { rank: "A", suit: "Spades" }, { rank: "K", suit: "Diamonds" } ],
      planets: ["Pluto"],
      tarots: ["Hierophant"],
      jokers: [ { name: "Bull", img: jokerImages.Bull }, { name: "Castle", img: jokerImages.Castle }, { name: "Stuntman", img: jokerImages.Stuntman } ]
    });
    plans.push({
      title: "Plan B: X-Mult Overdrive",
      description: "Use high base mult hands with massive X-Mult to overcome the balanced equation.",
      bulletPoints: [
        "PhotChad combo (Photograph + Hanging Chad) works beautifully on Face Cards.",
        "Ignore raw chips completely, focus entirely on base mult and x-mult.",
        "Glass cards provide massive boosts."
      ],
      bestHands: [ { name: "Pair", level: 3, chips: 10, mult: 2 } ],
      bestCards: [ { rank: "K", suit: "Hearts" }, { rank: "Q", suit: "Clubs" } ],
      planets: ["Mercury"],
      tarots: ["Empress"],
      jokers: [ { name: "Photograph", img: jokerImages.Photograph }, { name: "Hanging Chad", img: jokerImages.HangingChad }, { name: "Brainstorm", img: jokerImages.Brainstorm } ]
    });
  } else if (deck === "Abandoned Deck") {
    plans.push({
      title: "Plan A: Ride the Bus",
      description: "Since there are no Face Cards natively, this is the perfect deck for Ride the Bus.",
      bulletPoints: [
        "Play small hands to keep leveling Ride the Bus up.",
        "Green Joker also works perfectly here due to no penalty for discards if you don't use them.",
        "Level up High Card, Pair, or Two Pair."
      ],
      bestHands: [ { name: "Two Pair", level: 2, chips: 20, mult: 2 } ],
      bestCards: [ { rank: "10", suit: "Spades" }, { rank: "9", suit: "Diamonds" } ],
      planets: ["Uranus", "Mercury"],
      tarots: ["Hanged Man"],
      jokers: [ { name: "Ride the Bus", img: jokerImages.RideTheBus }, { name: "Green Joker", img: jokerImages.GreenJoker }, { name: "Space Joker", img: jokerImages.SpaceJoker } ]
    });
    plans.push({
      title: "Plan B: Four / Five of a Kind",
      description: "Smaller deck size (40 cards) means duplicating ranks is much easier.",
      bulletPoints: [
        "Use Death cards to focus heavily on a single rank like 10 or 8.",
        "Mars and Planet X are your best friends.",
        "Very consistent late-game if you trim the deck properly."
      ],
      bestHands: [ { name: "5 of a Kind", level: 1, chips: 120, mult: 12 } ],
      bestCards: [ { rank: "10", suit: "Clubs" }, { rank: "10", suit: "Spades" } ],
      planets: ["Mars", "Planet X"],
      tarots: ["Death", "Hanged Man"],
      jokers: [ { name: "Blueprint", img: jokerImages.Blueprint }, { name: "Brainstorm", img: jokerImages.Brainstorm } ]
    });
  } else {
    plans.push({
      title: "Plan A: The Econ Start",
      description: "Secure $25 as quickly as possible and play what the game gives you.",
      bulletPoints: [
        "Take any flat chip/mult joker early to survive Ante 1 and 2.",
        "Do not overspend on rerolls before Ante 4.",
        "Pivot your hand strategy based on the first strong uncommon/rare Joker you find."
      ],
      bestHands: [ { name: "Full House", level: 1, chips: 40, mult: 4 } ],
      bestCards: [ { rank: "A", suit: "Spades" }, { rank: "K", suit: "Hearts" } ],
      planets: ["Earth"],
      tarots: ["Hermit", "Temperance"],
      jokers: [ { name: "Vagabond", img: jokerImages.Vagabond }, { name: "Burnt Joker", img: jokerImages.BurntJoker } ]
    });
    plans.push({
      title: "Plan B: Early Planet Scaling",
      description: "Invest heavily into one hand type early using Celestial Packs.",
      bulletPoints: [
        "Pick a hand (like Flushes or Full Houses) and buy every pack for it.",
        "Look for Space Joker, Burnt Joker, or Blue Seals to accelerate hand levels.",
        "Requires less reliance on Jokers for base scoring."
      ],
      bestHands: [ { name: "Straight", level: 3, chips: 30, mult: 4 } ],
      bestCards: [ { rank: "10", suit: "Clubs" }, { rank: "J", suit: "Diamonds" } ],
      planets: ["Saturn"],
      tarots: ["Fool", "Emperor"],
      jokers: [ { name: "Space Joker", img: jokerImages.SpaceJoker }, { name: "Burnt Joker", img: jokerImages.BurntJoker } ]
    });
  }

  if (isHighStake) {
    plans = [
      {
        title: "High Stake Plan 1: High Card / Pair Meta",
        description: "At high stakes (less discards, larger blind requirements), fishing for big hands will kill you.",
        bulletPoints: [
          "Commit entirely to High Card or Pair.",
          "Use Pluto or Mercury planet cards constantly.",
          "Score relies 100% on Jokers, Steel Cards, and Red Seals in hand, NOT the cards played."
        ],
        bestHands: [ { name: "High Card", level: 10, chips: 5, mult: 1 } ],
        bestCards: [ { rank: "K", suit: "Spades" }, { rank: "K", suit: "Hearts" } ],
        planets: ["Pluto"],
        tarots: ["Hanged Man", "Death"],
        jokers: [ { name: "Baron", img: jokerImages.Baron }, { name: "Mime", img: jokerImages.Mime }, { name: "Blueprint", img: jokerImages.Blueprint } ]
      },
      {
        title: "High Stake Plan 2: Retrigger Shenanigans",
        description: "Rely on retriggering powerful base cards rather than complex hands.",
        bulletPoints: [
          "Hanging Chad + Photograph is the cheapest and most reliable scoring engine.",
          "Play any hand that features your enhanced card first.",
          "Thin the deck aggressively so you always draw your retriggers."
        ],
        bestHands: [ { name: "Pair", level: 2, chips: 10, mult: 2 } ],
        bestCards: [ { rank: "Q", suit: "Clubs" }, { rank: "Q", suit: "Spades" } ],
        planets: ["Mercury"],
        tarots: ["Empress", "Death"],
        jokers: [ { name: "Hanging Chad", img: jokerImages.HangingChad }, { name: "Photograph", img: jokerImages.Photograph }, { name: "Bloodstone", img: jokerImages.Bloodstone } ]
      },
      ...plans.slice(0, 1)
    ];
  }

  if (plans.length < 3) {
    plans.push({
      title: "Plan C: The Generic X-Mult Carry",
      description: "A universal backup plan if you don't find your specific synergizing Jokers.",
      bulletPoints: [
        "Stock up on Steel cards and find standard X-Mult jokers.",
        "Stuntman or a high-level planet for base score.",
        "Use Blueprint/Brainstorm on your highest X-Mult."
      ],
      bestHands: [ { name: "Two Pair", level: 1, chips: 20, mult: 2 } ],
      bestCards: [ { rank: "A", suit: "Hearts" }, { rank: "8", suit: "Spades" } ],
      planets: ["Venus", "Earth"],
      tarots: ["Hermit"],
      jokers: [ { name: "Blueprint", img: jokerImages.Blueprint }, { name: "Brainstorm", img: jokerImages.Brainstorm }, { name: "Stuntman", img: jokerImages.Stuntman } ]
    });
  }

  return plans;
}
