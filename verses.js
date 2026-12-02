// Excerpts from F. Max Müller's 1881 public-domain translation.
// Reflections are contemporary practice notes written for Stillwater.
const dhammapada = [
  {
    verse: 82,
    quote: "Wise people, after they have listened to the laws, become serene, like a deep, smooth, and still lake.",
    reflection: "The lake is an image of a mind that has taken a teaching to heart. Bring one line from your reading into the next conversation, and give the other person time to finish."
  },
  {
    verse: 35,
    quote: "A tamed mind brings happiness.",
    reflection: "A wandering mind gives you a place to begin. Each time you notice that you have drifted, gently feel the next breath all the way out."
  },
  {
    verse: 5,
    quote: "Hatred ceases by love",
    reflection: "Recall a small hurt that keeps replaying. Before you answer it again in your head, see if you can wish both yourself and the other person a moment of peace."
  },
  {
    verse: 122,
    quote: "Even by the falling of water-drops a water-pot is filled",
    reflection: "The verse compares small good deeds to drops collecting in a jar. Think of one small kindness you received today and one you could pass along."
  },
  {
    verse: 81,
    quote: "As a solid rock is not shaken by the wind, wise people falter not amidst blame and praise.",
    reflection: "A compliment and a criticism can each keep us occupied for hours. Feel the floor beneath your feet as you notice what either one stirs in you."
  },
  {
    verse: 80,
    quote: "Wise people fashion themselves.",
    reflection: "The verse places practice alongside the work of carpenters and arrow makers. Choose one gesture to work on today, perhaps letting someone finish a sentence."
  },
  {
    verse: 55,
    quote: "The perfume of virtue is unsurpassed.",
    reflection: "Think of someone whose quiet generosity stayed with you long after you parted. What do you remember about the particular thing they did?"
  },
  {
    verse: 49,
    quote: "As the bee collects nectar and departs without injuring the flower, or its colour or scent, so let a sage dwell in his village.",
    reflection: "A bee draws nourishment while leaving the flower intact. As you leave your seat, consider one shared space you could leave ready for the next person."
  },
  {
    verse: 63,
    quote: "The fool who knows his foolishness, is wise at least so far.",
    reflection: "There is relief in being able to say that you do not know. Make room for one honest question the next time you feel pressed to have an answer."
  },
  {
    verse: 26,
    quote: "The wise man keeps earnestness as his best jewel.",
    reflection: "Earnestness can be as ordinary as keeping a promise to sit for a few minutes. Notice the care it took to make time for this practice today."
  },
  {
    verse: 43,
    quote: "A well-directed mind will do us greater service.",
    reflection: "Consider the thoughts you return to between classes or on your way home. Which of them help you meet the next person with patience?"
  },
  {
    verse: 36,
    quote: "Thoughts well guarded bring happiness.",
    reflection: "An irritation can grow while you silently rehearse what to say. Catching it early gives you a moment to choose the words you actually want to use."
  },
  {
    verse: 54,
    quote: "The odour of good people travels even against the wind",
    reflection: "An act of care can reach someone you never meet. Recall a kindness you learned from another person and notice where it has travelled since."
  },
  {
    verse: 118,
    quote: "If a man does what is good, let him do it again",
    reflection: "Recall one helpful thing you did almost without thinking. Look for another small occasion to do it deliberately."
  },
  {
    verse: 96,
    quote: "His thought is quiet, quiet are his word and deed",
    reflection: "The verse traces stillness from a thought into speech and action. When you get up, carry that attention into one ordinary movement, such as setting down a cup."
  },
  {
    verse: 158,
    quote: "Let each man direct himself first to what is proper, then let him teach others",
    reflection: "Bring to mind a piece of advice you often give. Find one chance to try it yourself today and see what the experience teaches you."
  },
  {
    verse: 327,
    quote: "Be not thoughtless, watch your thoughts!",
    reflection: "During your next pause, notice the thought that is already there. You can look at it for a moment before deciding whether to follow it."
  },
  {
    verse: 333,
    quote: "Pleasant is virtue lasting to old age, pleasant is a faith firmly rooted",
    reflection: "Think of an older person whose way of treating people you would like to learn. What small habit of theirs could you practise this week?"
  },
  {
    verse: 13,
    quote: "As rain breaks through an ill-thatched house, passion will break through an unreflecting mind.",
    reflection: "A roof is tended a little at a time. Notice one situation in which you tend to react quickly, and picture the pause you might take when it comes again."
  },
  {
    verse: 60,
    quote: "Long is a mile to him who is tired",
    reflection: "The verse begins with how differently the same distance feels to a tired traveller. Notice how your own condition colours the task ahead of you, and make room for an unhurried breath."
  },
  {
    verse: 16,
    quote: "He delights and rejoices, when he sees the purity of his own work.",
    reflection: "Take a moment to remember an action you can look back on gladly. Let yourself feel what it was like to act with care."
  },
  {
    verse: 78,
    quote: "Have virtuous people for friends",
    reflection: "Think of a friend who helps you become more patient or generous. Consider making time to sit, walk, or share a meal together."
  },
  {
    verse: 27,
    quote: "He who is earnest and meditative, obtains ample joy.",
    reflection: "See if there was a moment of simple enjoyment in sitting today. It may have been as small as the ease of setting your shoulders down."
  },
  {
    verse: 331,
    quote: "If an occasion arises, friends are pleasant",
    reflection: "Remember a particular moment when someone's company made a hard day easier. A short message of thanks can acknowledge that moment."
  }
];

// The new English renderings are translated for Stillwater from the linked classical texts.
// Numeric Dhammapada identifiers are already stored in readers' collections.
const VERSES = dhammapada.map(entry => ({
  ...entry,
  citation: 'Dhammapada · Verse ' + entry.verse,
  source: 'https://en.wikisource.org/wiki/Dhammapada_(Muller)',
  credit: 'English translation by F. Max Müller'
}));

function addExcerpts(title, source, excerpts) {
  VERSES.push(...excerpts.map(entry => ({
    ...entry,
    citation: title + ' · ' + entry.location,
    source: source + '#:~:text=' + encodeURIComponent(entry.anchor),
    credit: 'English rendering for Stillwater'
  })));
}

addExcerpts("Platform Sutra", "https://vbs.drbachinese.org/online_reading/sutra_explanation/SixthPat/sixthpatSutra.htm", [
  {
    "verse": "platform-lamp",
    "location": "Chapter 4",
    "anchor": "燈是光之體",
    "quote": "The lamp is the substance of the light. The light is the lamp at work.",
    "reflection": "Huineng compares concentration and wisdom to a lamp and its light. As you turn toward the next person, what does the attention you gathered here help you see?"
  },
  {
    "verse": "platform-upright",
    "location": "Chapter 4",
    "anchor": "常行一直心",
    "quote": "In every place, walking, standing, sitting, or lying down, always practice with a straightforward heart.",
    "reflection": "On your walk from here, recall something you want to say honestly. See if you can put it into a few kind, plain words."
  },
  {
    "verse": "platform-flow",
    "location": "Chapter 4",
    "anchor": "心不住法",
    "quote": "When the mind does not settle on any one thing, the Way flows freely.",
    "reflection": "Notice one description you have fixed on this sit, perhaps “restless” or “quiet.” What else happened that the word leaves out?"
  },
  {
    "verse": "platform-steadiness",
    "location": "Chapter 5",
    "anchor": "外離相為禪",
    "quote": "Outwardly, freedom from attachment to appearances is meditation. Inwardly, steadiness is concentration.",
    "reflection": "Let the sounds in the room come back into focus. Notice whether a sound can change while you keep listening."
  },
]);

addExcerpts("Diamond Sutra", "https://cbetaonline.dila.edu.tw/zh/T0235", [
  {
    "verse": "diamond-giving",
    "location": "Section 4",
    "anchor": "菩薩於法應無所住行於布施",
    "quote": "A bodhisattva practices giving without resting on anything at all.",
    "reflection": "Think of one small thing you could offer today. What would help the person receiving it, even if nobody knew you gave it?"
  },
  {
    "verse": "diamond-abiding",
    "location": "Section 10",
    "anchor": "應無所住而生其心",
    "quote": "Let the mind arise without making its home anywhere.",
    "reflection": "When a thought about the next hour comes, give it room. Notice the moment when another sound or sensation comes into view."
  },
  {
    "verse": "diamond-raft",
    "location": "Section 6",
    "anchor": "如筏喻者",
    "quote": "Understand that the teaching I have spoken is like a raft. Even the teachings are to be let go.",
    "reflection": "Recall an instruction that helped you settle today. Once it has done its work, what is it like to let the words fall quiet?"
  },
  {
    "verse": "diamond-dew",
    "location": "Section 32",
    "anchor": "一切有為法",
    "quote": "See all conditioned things this way: as a dream, an illusion, a bubble, a shadow, as dew or a flash of lightning.",
    "reflection": "Listen for the last trace of the bowl. Can you hear exactly when it becomes silence?"
  },
]);

addExcerpts("Fukanzazengi", "https://ja.wikisource.org/wiki/普勸坐禪儀", [
  {
    "verse": "fukan-rising",
    "location": "Dōgen",
    "anchor": "若從坐起",
    "quote": "When you finish sitting, begin to move slowly. Rise with ease and care.",
    "reflection": "Before you reach for your phone or bag, feel the shift of weight that lets you stand. Give that movement its own time."
  },
  {
    "verse": "fukan-light",
    "location": "Dōgen",
    "anchor": "須學回光返照之退歩",
    "quote": "Learn the backward step that turns the light around to shine inward.",
    "reflection": "Recall a moment when your attention went out in search of something. What can you feel here before you follow it?"
  },
  {
    "verse": "fukan-ears",
    "location": "Dōgen",
    "anchor": "要令耳與肩對",
    "quote": "Let the ears line up with the shoulders, and the nose with the navel.",
    "reflection": "Notice where your head rests above your shoulders. If it feels comfortable, find a balance that takes a little less effort."
  },
  {
    "verse": "fukan-lightning",
    "location": "Dōgen",
    "anchor": "形質如草露",
    "quote": "The body is like dew on grass. A lifetime is like a flash of lightning.",
    "reflection": "Think of someone you have been meaning to spend time with. Is there a small way to make room for them today?"
  },
]);

addExcerpts("Sandōkai", "https://terebess.hu/zen/shitou-eng.html", [
  {
    "verse": "sandokai-steps",
    "location": "Shitou Xiqian",
    "anchor": "明暗各相對",
    "quote": "Light and dark face one another like the forward foot and the trailing foot in a step.",
    "reflection": "When you next walk, feel both feet for a moment. Notice how each takes its turn bearing your weight."
  },
  {
    "verse": "sandokai-elements",
    "location": "Shitou Xiqian",
    "anchor": "火熱風動搖",
    "quote": "Fire has heat, wind stirs, water has wetness, and earth is firm.",
    "reflection": "Feel the warmth of your hands, the air at your nostrils, or the floor underfoot. Stay with one of these simple sensations for a breath."
  },
  {
    "verse": "sandokai-path",
    "location": "Shitou Xiqian",
    "anchor": "觸目不會道",
    "quote": "If you miss the Way in what meets your eyes, how will your feet know the path?",
    "reflection": "Before you look for something to do next, let one ordinary detail of this room come into focus. What had you passed over?"
  },
  {
    "verse": "sandokai-time",
    "location": "Shitou Xiqian",
    "anchor": "謹白參玄人",
    "quote": "To those who study the mystery, I offer this earnest request: do not let your days pass in vain.",
    "reflection": "Think back over these few minutes of sitting. Which small moment would you like to give this much attention to again?"
  },
]);
