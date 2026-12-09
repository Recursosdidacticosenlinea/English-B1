/* Chatbot conversation for this unit (Speaking → "Talk with Sam").
   You can edit everything here without touching the program:

   bot        name, initials for the avatar, and voice ("m" = man, "f" = woman)
   hello      what the bot says at the start (one bubble per line)
   questions  6–8 questions, in order. Each question has:
     ask        the question (shown and read aloud)
     keywords   unit words or expressions that count. Write the base form:
                "get on with" also accepts "got on with", "getting on with"…
                Write alternatives with |  →  "a hostel|a hotel"
                ("someone" accepts any person; "my" accepts any possessive)
     minKeywords  how many keywords the answer needs (0 = none required)
     grammar    structures the answer must use ([] = none). Used in this unit:
                "reporting"             reporting verbs (told me to, refused to, warned…)
                "because"               giving reasons (because…)
                (the full list is in assets/unit.js → CHAT_GRAMMAR)
     minWords   the shortest acceptable answer (in words)
     hint       what the bot says if the grammar is missing
     reactions  (optional) replies for this question when the answer is good
   reactions  general replies for good answers (one is chosen at random)
   vocab      unit vocabulary for the final summary ("used" / "not used yet")
   goodbye    what the bot says at the end
   After editing, change chat.js?v=N to the next number in index.html. */
window.CHAT = {
  bot: { name: "Sam", initials: "S", voice: "m" },
  hello: [
    "Hi, I'm Sam! Today we're talking about news, advice and fake news.",
    "I'll ask you seven questions. Answer with one, two or three sentences. Ready? Let's start!"
  ],
  questions: [
    {
      ask: "Where do you get your news?",
      keywords: ["news", "social media|newspaper|tv|a source|source", "reliable"],
      minKeywords: 1,
      grammar: [],
      minWords: 8
    },
    {
      ask: "What advice did your parents always give you?",
      keywords: ["advice", "mom|dad|mother|father|parents", "told"],
      minKeywords: 1,
      grammar: ["reporting"],
      minWords: 8,
      hint: "Report it: My mom always told me to study hard."
    },
    {
      ask: "What did someone warn you not to do?",
      keywords: ["warn", "not to"],
      minKeywords: 1,
      grammar: ["reporting"],
      minWords: 6,
      hint: "Report it: My friend warned me not to trust strangers online."
    },
    {
      ask: "Have you ever promised or refused to do something important?",
      keywords: ["promise|refuse", "do"],
      minKeywords: 1,
      grammar: ["reporting"],
      minWords: 8,
      hint: "Report it: I promised to help my brother with his homework."
    },
    {
      ask: "Have you ever shared fake news by mistake?",
      keywords: ["share", "a hoax|hoax|fake|misleading", "go viral|viral"],
      minKeywords: 1,
      grammar: [],
      minWords: 8
    },
    {
      ask: "How do you fact-check a story?",
      keywords: ["fact-check|check", "a source|source|evidence", "reliable"],
      minKeywords: 1,
      grammar: [],
      minWords: 8
    },
    {
      ask: "Why does clickbait work so well?",
      keywords: ["clickbait", "a headline|headline", "curious|click"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 8,
      hint: "Give a reason: Clickbait works because people are curious."
    }
  ],
  reactions: [
    "Interesting!",
    "That's a great example.",
    "I see. Thanks for sharing!",
    "Nice! You explained that really well.",
    "Ha, I can relate!",
    "Good answer!",
    "Oh, that's interesting. Thanks!",
    "That makes sense."
  ],
  vocab: ["a headline", "a source", "reliable", "misleading", "fact-check", "go viral", "clickbait", "a hoax", "a conspiracy theory", "share", "biased", "evidence", "manipulated photo", "an influencer", "spread misinformation"],
  goodbye: "That's all from me. Thanks for the chat! Look at your results below, then download your conversation and send it to your adviser."
};
