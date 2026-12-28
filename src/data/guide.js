// Content used across the site. Edit the text here; the pages pick it up automatically.

// What each card position means (shown on every reading page, "card by card")
export const POSITION_NOTES = {
  "Your card of the day": "The energy to carry with you today: a theme to notice, not a rule to follow.",
  "Your Yes/No answer": "One card that leans towards yes or no. Upright cards lean yes, reversed cards lean no.",
  "Current situation": "Where you stand right now, including what you may not have put into words yet.",
  "What option 1 represents": "What the first path stands for: what it offers you and what it asks of you.",
  "Option 1 potential outcome": "Where the first path may lead if you follow it.",
  "What option 2 represents": "What the second path stands for and what it asks of you.",
  "Option 2 potential outcome": "Where the second path may lead if you choose it.",
  "Advice": "Guidance on how to move forward, and what to keep in mind while you decide.",
  "Strength": "A quality or resource you already have and can lean on.",
  "Challenge": "The obstacle or lesson that needs your attention.",
  "Answer": "The overall response of the cards to your question, tying the other cards together.",
  "The 1st person": "The first person in the relationship, usually you: your energy, feelings and role.",
  "Needs": "What you need from this connection to feel secure and understood.",
  "The 2nd person": "The other person: their energy and how they show up in the relationship.",
  "Intentions": "What the other person wants or intends, as far as the cards can show.",
  "Current relationship": "The state of the bond today: its mood, strengths and tensions.",
  "Future relationship": "Where the connection may be heading if things continue as they are.",
  "General energy": "The overall theme of the month: the weather you will be moving through.",
  "Love": "What to expect in matters of the heart: romance, friendship and family.",
  "Work": "The outlook for your career, studies or projects.",
  "Money": "The outlook for your finances and material security. For reflection, not financial advice.",
};

export const READING_INFO = {
  day: { time: "1 minute", about: "A single card to set your intention for the day. Draw it in the morning, keep its theme in mind, and look back at it in the evening to see how it showed up.",
    tips: ["Draw at the start of your day, before you check your phone.", "Notice how the card makes you feel before you read what it means.", "Come back tonight and ask yourself: where did this theme appear?"] },
  yesno: { time: "1 minute", about: "A quick, simple answer to a clear question. Because it is only one card, the answer is general, so treat it as a nudge rather than a verdict.",
    tips: ["Ask a question that truly has two possible answers.", "Ask it once. Drawing again until you like the answer defeats the purpose.", "If you feel strongly about the answer, that reaction is useful information too."] },
  choice: { time: "3 minutes", about: "Made for a crossroads. It looks at your situation, what each option stands for and where each could lead, then closes with advice.",
    tips: ["Name both options clearly before you shuffle.", "Treat the two outcomes as possibilities, not promises.", "Read the Advice card last. It often reframes the whole choice."] },
  love: { time: "3 minutes", about: "A five-card look at your romantic life: where you stand, the strength you bring, the challenge in front of you, the advice you need and where things may be heading.",
    tips: ["Be honest about where you are, not where you wish you were.", "Ask about your own actions and feelings more than about someone else's mind.", "A difficult card names a lesson to learn, not a doom to fear."] },
  relationship: { time: "4 minutes", about: "A seven-card reading for any relationship: a partner, friend, family member or colleague. It looks at both people, their needs and intentions, and how the bond may grow.",
    tips: ["Describe who the person is to you: partner, friend, parent or colleague.", "Read the two people's cards side by side before looking at the future.", "Use the Advice card as a way to start a conversation, not as a script."] },
  question: { time: "3 minutes", about: "A flexible five-card reading for questions about career, family, personal growth or love. It moves from your situation to a clear answer.",
    tips: ["Give context. One or two sentences work better than a single word.", "Ask \"how\" and \"what\" questions rather than \"will\" questions.", "Please avoid health questions. They need a qualified professional."] },
  month: { time: "4 minutes", about: "A six-card forecast for the next four weeks: the general energy, your main challenge, advice, and what to expect in love, work and money.",
    tips: ["Draw at the start of the month, or on your birthday.", "Write the cards down and come back to them in two weeks.", "Treat the Challenge card as preparation. Being warned is being ready."] },
};

export const STEPS = [
  ["Ask", "Choose a reading and, if it asks for one, type your question. Be specific about what you want clarity on."],
  ["Draw", "Shuffle the full 78-card deck, then pick the cards that call to you. Flip each one yourself, in any order."],
  ["Be read", "See what each card says in its position, then a summary of your situation, a guide card and one step to take."],
];

export const FEATURES = [
  ["✦", "A real shuffle", "The full deck is shuffled with your browser's secure random generator before you choose, so the cards you pick are truly yours."],
  ["☾", "Classic Rider-Waite cards", "All 78 cards use the classic Rider-Waite-Smith artwork, first published in 1909, with upright and reversed meanings."],
  ["♡", "Seven ways to read", "From a one-card daily draw to a seven-card relationship reading, each with its own spread and its own meanings."],
  ["∞", "Private by design", "No account and no sign-up. Your questions stay in your browser and are not sent to a server."],
];

export const DECK = [
  { name: "Major Arcana", el: "spirit", tag: "22 cards", img: `${import.meta.env.BASE_URL}cards/00-TheFool.webp`, text: "The big life lessons and turning points, from The Fool to The World." },
  { name: "Wands", el: "fire", tag: "Fire · 14 cards", img: `${import.meta.env.BASE_URL}cards/Wands01.webp`, text: "Passion, ambition and action." },
  { name: "Cups", el: "water", tag: "Water · 14 cards", img: `${import.meta.env.BASE_URL}cards/Cups01.webp`, text: "Emotion, love and relationships." },
  { name: "Swords", el: "air", tag: "Air · 14 cards", img: `${import.meta.env.BASE_URL}cards/Swords01.webp`, text: "Thought, truth and conflict." },
  { name: "Pentacles", el: "earth", tag: "Earth · 14 cards", img: `${import.meta.env.BASE_URL}cards/Pentacles01.webp`, text: "Work, money and the material world." },
];

export const TAROT_IS = [
  "A mirror for your own thoughts and feelings",
  "A prompt to see a situation from a new angle",
  "A calm ritual for making time to reflect",
  "A way to name choices you already half know",
];
export const TAROT_ISNT = [
  "A guaranteed prediction of the future",
  "A replacement for medical, legal or financial advice",
  "A way to take away your free will or decide for you",
  "Something to repeat until you get the answer you want",
];

export const CREDIT_FAQ = [
  ["Do credits expire?", "No. Credits stay on your device until you use them."],
  ["Which readings are free?", "Card of the day and Yes/No Reading cost nothing, and you can use them as often as you like."],
  ["What if a reading fails?", "Credits are taken when you shuffle. If the cards cannot be read, press Try again and you will not pay a second time."],
  ["Where are my credits stored?", "On this device, in your browser. If you clear your browser data or switch devices, your balance starts again."],
];

export const CONTACT_TOPICS = [
  ["A question about a reading", "Question about a reading"],
  ["Something is not working", "Problem report"],
  ["An idea or suggestion", "Suggestion"],
  ["Business or press", "Business enquiry"],
];