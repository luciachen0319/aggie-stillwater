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
  {
    "verse": "platform-water",
    "location": "Chapter 1",
    "anchor": "如人飲水",
    "quote": "It is like drinking water. You know for yourself how cool or warm it is.",
    "reflection": "Huiming uses this image after an exchange with his teacher. Recall something about this sit that only you could have noticed."
  },
  {
    "verse": "platform-ferry",
    "location": "Chapter 1",
    "anchor": "迷時師度",
    "quote": "When I was confused, my teacher ferried me across. With awakening, I ferry myself across.",
    "reflection": "Huineng and his teacher are speaking in a boat. Think of something someone taught you that you can now put into practice on your own."
  },
  {
    "verse": "platform-banner",
    "location": "Chapter 1",
    "anchor": "仁者心動",
    "quote": "The wind is not moving. The banner is not moving. Friends, it is your mind that moves.",
    "reflection": "Two monks are arguing about a banner. As you remember your last disagreement, can you feel the moment your attention took a side?"
  },
  {
    "verse": "platform-meal",
    "location": "Chapter 2",
    "anchor": "猶如說食不飽",
    "quote": "It is like talking about food and never getting full.",
    "reflection": "Huineng is speaking about reciting the word wisdom. Think of one teaching you often repeat. What would doing it look like this afternoon?"
  },
  {
    "verse": "platform-space",
    "location": "Chapter 2",
    "anchor": "心量廣大",
    "quote": "The mind has a vast capacity, like open space without an edge.",
    "reflection": "Bring to mind two feelings you have about the same event. Give them enough room to be present together."
  },
  {
    "verse": "platform-emptiness",
    "location": "Chapter 2",
    "anchor": "莫聞吾說空",
    "quote": "When you hear me speak of emptiness, take care not to cling to emptiness.",
    "reflection": "If you were trying to make your mind blank, listen to the sounds around you. What happens when you let them be part of sitting?"
  },
  {
    "verse": "platform-world",
    "location": "Chapter 2",
    "anchor": "佛法在世間",
    "quote": "The Buddha’s teaching is here in the world. Awakening is inseparable from the world.",
    "reflection": "What ordinary part of your day could use the quality of attention you just brought to sitting?"
  },
  {
    "verse": "platform-respect",
    "location": "Chapter 3",
    "anchor": "內心謙下是功",
    "quote": "To be humble inwardly is merit. To act with courtesy outwardly is virtue.",
    "reflection": "Recall someone whose work made your day easier. What would a small, specific acknowledgment sound like?"
  },
  {
    "verse": "platform-home",
    "location": "Chapter 3",
    "anchor": "若欲修行",
    "quote": "If you wish to practice, you can do so at home. It need not depend on being in a monastery.",
    "reflection": "Pick one familiar place where you live. What might remind you to pause there for a breath tomorrow?"
  },
  {
    "verse": "platform-questions",
    "location": "Chapter 3",
    "anchor": "有疑即問",
    "quote": "When you have a doubt, ask. I will explain it for you.",
    "reflection": "The teacher says this to a visitor who has stayed after a meal. Is there a question you would like to bring to your next group sit?"
  },
  {
    "verse": "platform-quarrel",
    "location": "Chapter 4",
    "anchor": "自悟修行",
    "quote": "Awakening for yourself and carrying out the practice do not depend on winning an argument.",
    "reflection": "Remember a conversation where getting the last word felt important. What question went unheard?"
  },
  {
    "verse": "platform-incense",
    "location": "Chapter 6",
    "anchor": "此香各自內薰",
    "quote": "Let each of these fragrances perfume you from within. Do not seek them outside.",
    "reflection": "The fragrances here stand for qualities of practice. Which quality would someone notice in the way you treat them today?"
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
  {
    "verse": "diamond-seat",
    "location": "Section 1",
    "anchor": "洗足已",
    "quote": "When he had washed his feet, he spread his seat and sat down.",
    "reflection": "The sutra opens with the Buddha returning from his meal. What ordinary movement helps you mark the beginning of a sit?"
  },
  {
    "verse": "diamond-question",
    "location": "Section 2",
    "anchor": "應云何住",
    "quote": "How should those who have set their hearts on complete awakening abide? How should they steady their minds?",
    "reflection": "Subhuti asks how an intention becomes a way of living. Recall the intention that first brought you to sit."
  },
  {
    "verse": "diamond-beings",
    "location": "Section 3",
    "anchor": "實無眾生",
    "quote": "Though countless beings are brought to liberation in this way, no being can be grasped as one who has been liberated.",
    "reflection": "The vow embraces every being. Think of someone you hope to help, and leave room for their own account of what they need."
  },
  {
    "verse": "diamond-marks",
    "location": "Section 5",
    "anchor": "若見諸相非相",
    "quote": "If you see that appearances are not fixed marks, you see the Tathagata.",
    "reflection": "Recall a first impression that changed as you came to know someone. What did the first impression leave out?"
  },
  {
    "verse": "diamond-fixed",
    "location": "Section 7",
    "anchor": "無有定法",
    "quote": "There is no fixed teaching called complete awakening, and no fixed teaching the Tathagata can pronounce.",
    "reflection": "Recall some advice that helped in one situation. What would you need to notice before offering it in another?"
  },
  {
    "verse": "diamond-stream",
    "location": "Section 9",
    "anchor": "入流而無所入",
    "quote": "Entering the stream is its name, yet there is nothing one enters.",
    "reflection": "Subhuti is speaking of the first stage of awakening. Notice what happens if you put down the question of how far your practice has progressed."
  },
  {
    "verse": "diamond-sight",
    "location": "Section 14",
    "anchor": "如人有目",
    "quote": "A bodhisattva who gives without clinging to things is like someone with clear eyes who sees many colors in the sunlight.",
    "reflection": "Before offering help, take a moment to look and listen. What becomes visible when you set your plan aside?"
  },
  {
    "verse": "diamond-mind",
    "location": "Section 18",
    "anchor": "過去心不可得",
    "quote": "Past mind cannot be held. Present mind cannot be held. Future mind cannot be held.",
    "reflection": "Recall a thought from the start of this sit. What is present now as you try to find it again?"
  },
  {
    "verse": "diamond-attainment",
    "location": "Section 22",
    "anchor": "乃至無有少法可得",
    "quote": "In complete awakening, I found not even the smallest thing that could be acquired.",
    "reflection": "If you were hoping to get something from these minutes, notice how that hope feels as you stand."
  },
  {
    "verse": "diamond-equal",
    "location": "Section 23",
    "anchor": "是法平等",
    "quote": "This teaching is even throughout, with nothing higher or lower. This is called complete awakening.",
    "reflection": "Picture the people who sat beside you, or others practicing today. What is it like to set comparisons down for a moment?"
  },
  {
    "verse": "diamond-voice",
    "location": "Section 26",
    "anchor": "若以色見我",
    "quote": "Whoever looks for me in visible form or seeks me in the sound of my voice walks a mistaken path and cannot see the Tathagata.",
    "reflection": "Recall a teacher whose manner impressed you. What did their teaching invite you to discover for yourself?"
  },
  {
    "verse": "diamond-coming",
    "location": "Section 29",
    "anchor": "無所從來",
    "quote": "The Tathagata comes from nowhere and goes nowhere. For this reason he is called Tathagata.",
    "reflection": "Tathagata is a title for the Buddha. Sit for one more breath with the puzzle of that name before trying to resolve it."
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
  {
    "verse": "fukan-way",
    "location": "Dōgen",
    "anchor": "道本圓通",
    "quote": "The Way is thoroughly present from the start. How could it depend on practice and realization?",
    "reflection": "Dōgen opens his instructions with a question. Let it accompany you the next time you take your seat."
  },
  {
    "verse": "fukan-room",
    "location": "Dōgen",
    "anchor": "靜室宜焉",
    "quote": "For someone practicing Zen, a quiet room is suitable.",
    "reflection": "Notice which sounds in your sitting place you can soften, and which ones simply belong to the place."
  },
  {
    "verse": "fukan-affairs",
    "location": "Dōgen",
    "anchor": "休息萬事",
    "quote": "Set your involvements aside. Give all your affairs a rest.",
    "reflection": "Which unfinished task was hardest to set down? Notice that it can wait for the length of one more breath."
  },
  {
    "verse": "fukan-judgment",
    "location": "Dōgen",
    "anchor": "不思善惡",
    "quote": "Leave thoughts of good and bad alone. Set aside judgments of right and wrong.",
    "reflection": "These are instructions for sitting. Notice any verdict you have already given this session and feel your feet before deciding anything more."
  },
  {
    "verse": "fukan-cushion",
    "location": "Dōgen",
    "anchor": "厚敷坐物",
    "quote": "Where you usually sit, lay down a thick mat and place a round cushion on top.",
    "reflection": "The instructions begin with the support beneath a person. What small adjustment would make your own seat more comfortable?"
  },
  {
    "verse": "fukan-clothing",
    "location": "Dōgen",
    "anchor": "寛繋衣帶",
    "quote": "Loosen your clothing and sash, and arrange them neatly.",
    "reflection": "Notice whether anything is pressing or pulling as you sit. Make one small adjustment with care."
  },
  {
    "verse": "fukan-upright",
    "location": "Dōgen",
    "anchor": "乃正身端坐",
    "quote": "Settle your body upright, without leaning left or right, bending forward, or tilting back.",
    "reflection": "Feel your weight where it meets your seat. How much effort do you need to balance there today?"
  },
  {
    "verse": "fukan-breath",
    "location": "Dōgen",
    "anchor": "鼻息微通",
    "quote": "Keep the eyes open and let the breath pass gently through the nose.",
    "reflection": "Let one breath find its own pace. Notice the air moving without trying to make it quieter."
  },
  {
    "verse": "fukan-thinking",
    "location": "Dōgen",
    "anchor": "思量箇不思量底",
    "quote": "Think of what does not think. How do you think of what does not think? Beyond thinking.",
    "reflection": "Let the question stay open for a moment. What happens to a thought when you leave it unfinished?"
  },
  {
    "verse": "fukan-dragon",
    "location": "Dōgen",
    "anchor": "如龍得水",
    "quote": "Grasp this point and you are like a dragon in water, like a tiger resting against its mountain.",
    "reflection": "Recall a moment when sitting felt as natural as being at home. What did you notice in your body?"
  },
  {
    "verse": "fukan-ability",
    "location": "Dōgen",
    "anchor": "莫簡利人鈍者",
    "quote": "Make no distinction between the quick and the slow. Wholehearted effort is itself practicing the Way.",
    "reflection": "Remember a moment when you had to begin again. What did wholehearted effort look like in that instant?"
  },
  {
    "verse": "fukan-seat",
    "location": "Dōgen",
    "anchor": "何抛却自家之坐牀",
    "quote": "Why abandon your own seat and wander through the dust of other lands?",
    "reflection": "Take a look at the place where you just sat. What makes it a place you can return to?"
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
  {
    "verse": "sandokai-transmission",
    "location": "Shitou Xiqian",
    "anchor": "竺土大仙心",
    "quote": "The mind of the great sage of India is intimately passed from west to east.",
    "reflection": "Recall one practice someone showed you in person. What did you learn by being there with them?"
  },
  {
    "verse": "sandokai-ancestors",
    "location": "Shitou Xiqian",
    "anchor": "人根有利鈍",
    "quote": "People may be quick or slow. On the Way, the ancestors have no north or south.",
    "reflection": "Think of someone whose way of learning differs from yours. What have you learned by practicing alongside them?"
  },
  {
    "verse": "sandokai-streams",
    "location": "Shitou Xiqian",
    "anchor": "靈源明皎潔",
    "quote": "The source shines pure and bright. Its branching streams flow on in darkness.",
    "reflection": "Trace one small kindness back through the people who made it possible. Where does the trail become hard to see?"
  },
  {
    "verse": "sandokai-principle",
    "location": "Shitou Xiqian",
    "anchor": "執事元是迷",
    "quote": "Grasping at particular things is delusion. Accord with principle alone is not awakening either.",
    "reflection": "Choose one idea about your practice, then recall one actual moment of sitting. What does each help you see about the other?"
  },
  {
    "verse": "sandokai-senses",
    "location": "Shitou Xiqian",
    "anchor": "門門一切境",
    "quote": "At each gate of sense, all its objects meet and interweave, yet each also stands apart.",
    "reflection": "Listen while feeling the floor beneath you. How do sound and touch belong to this one moment while staying distinct?"
  },
  {
    "verse": "sandokai-sounds",
    "location": "Shitou Xiqian",
    "anchor": "色本殊質像",
    "quote": "Visible things differ in substance and shape. Sounds differ in the pleasure or pain they bring.",
    "reflection": "Listen to two sounds nearby. Can you notice their different textures along with your preference for one of them?"
  },
  {
    "verse": "sandokai-child",
    "location": "Shitou Xiqian",
    "anchor": "四大性自復",
    "quote": "The four elements return to their own natures like a child coming home to its mother.",
    "reflection": "Feel the support of the ground. For this breath, what is it like to let your weight return to it?"
  },
  {
    "verse": "sandokai-leaves",
    "location": "Shitou Xiqian",
    "anchor": "依根葉分布",
    "quote": "In each and every thing, the leaves spread out according to the root.",
    "reflection": "Consider one ordinary habit that grew from a practice you learned long ago. Where do you see its leaves today?"
  },
  {
    "verse": "sandokai-dark",
    "location": "Shitou Xiqian",
    "anchor": "當暗中有明",
    "quote": "Within darkness there is light. Do not meet it merely as something bright.",
    "reflection": "Think of something about today that is still unclear. Can you notice a detail without asking it to explain the whole?"
  },
  {
    "verse": "sandokai-place",
    "location": "Shitou Xiqian",
    "anchor": "萬物自有功",
    "quote": "Each of the myriad things has a work of its own, expressed in its use and place.",
    "reflection": "Look at an ordinary object within reach. Notice how its particular shape lets it do what it does."
  },
  {
    "verse": "sandokai-lid",
    "location": "Shitou Xiqian",
    "anchor": "事存函蓋合",
    "quote": "Things fit together like a box and its lid. Principle answers like arrowheads meeting point to point.",
    "reflection": "Place your palms together. Feel the small adjustments that let two different surfaces meet."
  },
  {
    "verse": "sandokai-distance",
    "location": "Shitou Xiqian",
    "anchor": "進歩非近遠",
    "quote": "Taking a step is no matter of far or near. In confusion, mountains and rivers stand between.",
    "reflection": "As you take your next step, feel it from heel to toe. For that instant, where is the distance you still have to go?"
  },
]);
