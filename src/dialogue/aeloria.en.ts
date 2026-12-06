import type { Cue, DialogueScript, Line } from "./types";

function lines(key: string, text: readonly string[], cues: Partial<Record<number, readonly [Cue["expression"], Cue["gesture"]]>> = {}): Line[] {
  let cue: Cue = { expression: "gentle-smile", gesture: "idle" };
  return text.map((value, index) => {
    const change = cues[index];
    if (change) cue = { expression: change[0], gesture: change[1] };
    return { ...cue, id: `aeloria.${key}.${index + 1}`, text: value };
  });
}

export const aeloriaEnglish: DialogueScript = {
  "awakening": {
    scene: 1,
    lines: lines("awakening", [
      "Oh! There you are!",
      "Goodness, aren't you a precious little thing?",
      "Hehe... forgive me. I suppose this must all be rather confusing for you.",
      "Come now, there's no need to be frightened. You're perfectly safe here with me.",
    ], {
      0: ["pleasant-surprise", "welcome"],
      1: ["gentle-smile", "head-tilt"],
      2: ["soft-laughter", "cover-mouth"],
    }),
    choices: [
      { label: "Where am I?", target: { node: "sanctuary" } },
      { label: "Who are you?", target: { node: "introduce" } },
      { label: "What happened to me?", target: { node: "previous-life" } },
    ],
  },
  "sanctuary": {
    scene: 1,
    lines: lines("sanctuary", [
      "You're in my little sanctuary, a place between life and death.",
      "Mortals aren't usually permitted to visit, so consider yourself a very special guest.",
    ]),
    next: { node: "identity-and-death" },
  },
  "introduce": {
    scene: 1,
    lines: lines("introduce", [
      "Oh dear, where are my manners?",
      "My name is Aeloria, the Goddess of Love and Rebirth.",
      "Although, you may simply call me Aeloria. There's no need to be so formal with me, sweetheart.",
    ], {
      0: ["gentle-smile", "hand-over-heart"],
    }),
    next: { node: "explain-death" },
  },
  "previous-life": {
    scene: 1,
    lines: lines("previous-life", [
      "Ah... I was wondering when you would ask.",
      "I'm afraid your previous life has come to an end, my dear.",
      "I know that may be difficult to accept. But please, don't be afraid.",
    ], {
      0: ["concerned", "hand-over-heart"],
    }),
    next: { node: "name-only" },
  },
  "identity-and-death": {
    scene: 2,
    lines: lines("identity-and-death", [
      "My name is Aeloria, the Goddess of Love and Rebirth.",
      "I'm afraid your previous life has come to an end, my dear.",
      "I know that may be difficult to accept. But please, don't be afraid.",
    ], {
      0: ["gentle-smile", "hand-over-heart"],
      1: ["concerned", "idle"],
    }),
    next: { node: "second-chance" },
  },
  "explain-death": {
    scene: 2,
    lines: lines("explain-death", [
      "I'm afraid your previous life has come to an end, my dear.",
      "I know that may be difficult to accept. But please, don't be afraid.",
    ], {
      0: ["concerned", "idle"],
    }),
    next: { node: "second-chance" },
  },
  "name-only": {
    scene: 2,
    lines: lines("name-only", [
      "My name is Aeloria, the Goddess of Love and Rebirth.",
    ]),
    next: { node: "second-chance" },
  },
  "second-chance": {
    scene: 2,
    lines: lines("second-chance", [
      "Every soul that comes before me carries a story. Some are beautiful, some are heartbreaking, and many end far too soon.",
      "But an ending does not mean that your story is without value.",
      "And yours, my dear, is not quite finished.",
      "I have decided to offer you something rather special.",
      "Another life.",
    ], {
      0: ["thoughtful", "idle"],
      2: ["gentle-smile", "hand-over-heart"],
    }),
    choices: [
      { label: "Another life?", target: { node: "new-world" } },
      { label: "You're going to reincarnate me?", target: { node: "new-world" } },
      { label: "Why are you helping me?", target: { node: "new-world" } },
    ],
  },
  "new-world": {
    scene: 2,
    lines: lines("new-world", [
      "Hehe! That's right!",
      "A completely new world awaits you. One filled with magic, magnificent creatures, beautiful kingdoms and countless adventures.",
      "There will be wonderful people to meet, friendships to treasure, and perhaps someone who will make your heart flutter.",
      "Oh, how exciting!",
      "Ahem... forgive me. I do get a little carried away when it comes to matters of the heart.",
      "I am the Goddess of Love, after all.",
    ], {
      0: ["excited-smile", "welcome"],
      3: ["excited-smile", "clasp-hands"],
      4: ["playful-grin", "idle"],
    }),
    next: { node: "responsibility" },
  },
  "responsibility": {
    scene: 3,
    lines: lines("responsibility", [
      "However, there is something important you must understand.",
      "This new world is not a fairy tale where everything will conveniently work out for you.",
      "Its people have lives, dreams, fears and loved ones of their own.",
      "Pain is real. Loss is real. And the choices you make will have consequences.",
      "You may encounter creatures far stronger than yourself. Please don't rush into danger simply because you believe yourself to be special.",
      "I would much rather see you return home safely than watch you throw away your precious new life.",
      "Promise me you'll take care of yourself, won't you?",
    ], {
      0: ["concerned", "idle"],
      6: ["gentle-smile", "head-tilt"],
    }),
    choices: [
      { label: "I promise.", target: { node: "promise" } },
      { label: "I'll do my best.", target: { node: "best" } },
      { label: "I want to become the strongest.", target: { node: "strongest" } },
    ],
  },
  "promise": {
    scene: 3,
    lines: lines("promise", [
      "That's what I like to hear. Good.",
    ]),
    next: { node: "gifts" },
  },
  "best": {
    scene: 3,
    lines: lines("best", [
      "That's all anyone can ask of you, my dear.",
    ]),
    next: { node: "gifts" },
  },
  "strongest": {
    scene: 3,
    lines: lines("strongest", [
      "My, my! Such ambition from such a tiny little soul!",
      "Hehe... I look forward to seeing what you become.",
      "Just remember that true strength is not measured by power alone.",
    ], {
      0: ["playful-grin", "head-tilt"],
      2: ["thoughtful", "idle"],
    }),
    next: { node: "gifts" },
  },
  "gifts": {
    scene: 4,
    lines: lines("gifts", [
      "Oh, sweetheart! I have something rather special prepared for you.",
      "Among these gifts are abilities that even the mightiest mortals could spend their entire lives dreaming of possessing.",
      "I can grant you one Divine blessing, or you may freely choose up to three of my other gifts.",
      "Would you like to become a legendary swordsman? A magnificent mage? Perhaps a hero whose name will be remembered for centuries?",
      "Hehe... although, between you and me, the most extraordinary gifts aren't always the ones that look the prettiest.",
      "Choose whatever makes your heart flutter, my dear. This is your story, after all.",
    ], {
      0: ["serene", "blessing"],
      2: ["soft-laughter", "cover-mouth"],
      3: ["serene", "extend-hand"],
    }),
    choices: [
      { label: "I'm ready to choose my abilities.", target: { node: "choose-skills" } },
      { label: "Can you explain how these abilities work?", target: { node: "explain-abilities" } },
      { label: "Are there limits to what I can choose?", target: { node: "ability-limits" } },
    ],
  },
  "explain-abilities": {
    scene: 4,
    lines: lines("explain-abilities", [
      "Think of them as little seeds of possibility.",
      "Some may appear insignificant at first, but with patience, knowledge and dedication, they may grow into something extraordinary.",
      "Even the most powerful gift can be wasted if its owner never learns how to use it.",
    ]),
    next: { node: "choose-skills" },
  },
  "ability-limits": {
    scene: 4,
    lines: lines("ability-limits", [
      "One Divine blessing takes all of your starting gifts. Otherwise, you may choose up to three gifts of any other rank.",
      "Take your time. You can release any gift and make a different choice before you confirm.",
      "And some souls, well... would like enough power to frighten the heavens themselves.",
      "I suppose everyone has their own idea of an adventure.",
    ], {
      0: ["thoughtful", "idle"],
      3: ["playful-grin", "head-tilt"],
    }),
    next: { node: "choose-skills" },
  },
  "choose-skills": {
    scene: 4,
    lines: lines("choose-skills", [
      "Now, shall we discover yours?",
    ], {
      0: ["serene", "blessing"],
    }),
    choices: [
      { label: "Choose Your Skills", target: { finish: "skills" } },
    ],
  },
  "reaction-power": {
    scene: 5,
    lines: lines("reaction-power", [
      "My goodness! You certainly aren't lacking in ambition.",
      "Try not to accidentally destroy an entire kingdom, alright?",
    ], {
      0: ["playful-grin", "idle"],
    }),
    next: { node: "forgetting-body" },
  },
  "reaction-healing": {
    scene: 5,
    lines: lines("reaction-healing", [
      "Aww... you wish to protect others?",
      "That's a beautiful thing, my dear. The world could always use another kind heart.",
    ], {
      0: ["closed-eye-smile", "idle"],
    }),
    next: { node: "forgetting-body" },
  },
  "reaction-magic": {
    scene: 5,
    lines: lines("reaction-magic", [
      "Oh, a little magician in the making!",
      "Magic is a beautiful thing. I hope you'll discover just how wonderful it can be.",
    ], {
      0: ["excited-smile", "idle"],
    }),
    next: { node: "forgetting-body" },
  },
  "reaction-physical": {
    scene: 5,
    lines: lines("reaction-physical", [
      "A warrior's path, is it?",
      "How brave. But do remember to protect yourself as well as those you care about.",
    ], {
      0: ["concerned", "idle"],
    }),
    next: { node: "forgetting-body" },
  },
  "reaction-monster": {
    scene: 5,
    lines: lines("reaction-monster", [
      "How fascinating!",
      "You may discover that even creatures feared by mortals are capable of affection and loyalty.",
    ], {
      0: ["pleasant-surprise", "idle"],
    }),
    next: { node: "forgetting-body" },
  },
  "reaction-few": {
    scene: 5,
    lines: lines("reaction-few", [
      "Oh? You wish to earn your strength yourself?",
      "There's something quite admirable about that.",
    ], {
      0: ["gentle-smile", "idle"],
    }),
    next: { node: "forgetting-body" },
  },
  "review": {
    scene: 5,
    lines: lines("review", [
      "All finished, sweetheart?",
      "Let's see what you've chosen.",
      "Oh? How interesting...",
      "I wonder what kind of person you'll become with these gifts.",
    ], {
      0: ["gentle-smile", "idle"],
      1: ["thoughtful", "touch-chin"],
    }),
    next: { node: "$reaction" },
  },
  "forgetting-body": {
    scene: 5,
    lines: lines("forgetting-body", [
      "Wonderful. Your gifts are ready.",
      "Now, what else are we forgetting?",
      "Oh!",
      "Your body, of course!",
    ], {
      0: ["gentle-smile", "idle"],
      2: ["pleasant-surprise", "idle"],
      3: ["soft-laughter", "cover-mouth"],
    }),
    next: { node: "appearance" },
  },
  "appearance": {
    scene: 6,
    lines: lines("appearance", [
      "Goodness, imagine if I accidentally sent you into the world looking like this!",
      "You would make quite the adorable little nightlight, wouldn't you?",
      "Although, I suppose that wouldn't make for much of an adventure.",
      "Come closer, darling.",
      "Your new body should be something you feel comfortable living in.",
      "Human, elf, demon, beastkin... or perhaps something a little more unusual.",
      "I won't judge you. Every living creature possesses its own kind of beauty.",
      "Tell me, my precious soul...",
      "What would you like to look like in your next life?",
    ], {
      0: ["playful-grin", "idle"],
      2: ["soft-laughter", "idle"],
      3: ["gentle-smile", "extend-hand"],
      6: ["serene", "blessing"],
    }),
    choices: [
      { label: "Create Your Character", target: { finish: "appearance" } },
    ],
  },
  "new-form": {
    scene: 7,
    lines: lines("new-form", [
      "Oh, look at you!",
      "Absolutely wonderful!",
      "I think your new form suits you beautifully.",
      "How lovely it is to see a little soul become someone new.",
      "From this moment forward, that body is yours. Take care of it, alright?",
      "You'll grow, change, become stronger, and perhaps one day look back on this moment with fondness.",
    ], {
      0: ["pleasant-surprise", "clasp-hands"],
      3: ["closed-eye-smile", "hand-over-heart"],
    }),
    next: { node: "farewell" },
  },
  "farewell": {
    scene: 8,
    lines: lines("farewell", [
      "Well then... I suppose our time together is almost over.",
      "I must admit, saying goodbye is my least favorite part of being a goddess.",
      "There's so much waiting for you beyond that light.",
      "You may become a hero, a wanderer, a scholar, or simply someone who lives a quiet and happy life.",
      "Whatever you choose, I hope it brings you happiness.",
      "Remember to cherish the people who stand beside you. Listen to their hearts, respect their wishes, and never take their kindness for granted.",
      "Love is a rather extraordinary power, you know.",
      "It cannot always be measured, learned from a book, or defeated with a sword.",
      "And sometimes, it is the very thing that gives us the strength to continue.",
      "Now go, my precious soul.",
      "Live freely. Laugh often. Love deeply.",
      "And may your new life become a story worth remembering.",
    ], {
      0: ["bittersweet-smile", "idle"],
      5: ["gentle-smile", "idle"],
      9: ["closed-eye-smile", "hand-over-heart"],
      11: ["serene", "blessing"],
    }),
    choices: [
      { label: "Thank you, Aeloria.", target: { node: "thanks" } },
      { label: "Will I ever see you again?", target: { node: "see-again" } },
      { label: "I'm ready to begin my new life.", target: { node: "ready-to-leave" } },
    ],
  },
  "thanks": {
    scene: 8,
    lines: lines("thanks", [
      "You're very welcome, sweetheart.",
      "Watching you discover your happiness is more than enough for me.",
    ], {
      0: ["closed-eye-smile", "farewell-wave"],
    }),
    choices: [
      { label: "Begin Your New Life", target: { finish: "reincarnation" } },
    ],
  },
  "see-again": {
    scene: 8,
    lines: lines("see-again", [
      "Hehe... who knows?",
      "The threads of fate have a rather mysterious way of bringing people together.",
      "Perhaps our paths will cross again someday.",
    ], {
      0: ["playful-grin", "farewell-wave"],
    }),
    choices: [
      { label: "Begin Your New Life", target: { finish: "reincarnation" } },
    ],
  },
  "ready-to-leave": {
    scene: 8,
    lines: lines("ready-to-leave", [
      "Then off you go, my dear.",
      "Your adventure awaits!",
    ], {
      0: ["gentle-smile", "farewell-wave"],
    }),
    choices: [
      { label: "Begin Your New Life", target: { finish: "reincarnation" } },
    ],
  },
};
