/* Chatbot conversation for this unit (Speaking → "Talk with Tom").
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
                "relative basic"        relative clauses (who, which, where, whose)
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
  bot: { name: "Tom", initials: "T", voice: "m" },
  hello: [
    "Hi, I'm Tom! Today we're talking about places I love.",
    "I'll ask you seven questions. Answer with one, two or three sentences. Ready? Let's start!"
  ],
  questions: [
    {
      ask: "Tell me about a place you love.",
      keywords: ["place", "located in|surrounded by", "city|town|beach|park|mountain"],
      minKeywords: 1,
      grammar: ["relative basic"],
      minWords: 8,
      hint: "Use a relative clause: It's a small town which is surrounded by mountains."
    },
    {
      ask: "What can you see and hear there?",
      keywords: ["see|hear", "a waterfall|waterfall|cobblestone streets|a viewpoint|viewpoint|birds|music"],
      minKeywords: 1,
      grammar: [],
      minWords: 8
    },
    {
      ask: "How would you describe the atmosphere?",
      keywords: ["the atmosphere|atmosphere", "peaceful|lively|crowded|picturesque"],
      minKeywords: 1,
      grammar: [],
      minWords: 8
    },
    {
      ask: "Who do you usually go there with?",
      keywords: ["family|friends|grandparents|partner", "go"],
      minKeywords: 1,
      grammar: ["relative basic"],
      minWords: 8,
      hint: "Use who: I go with my cousin, who lives near there."
    },
    {
      ask: "Is it a hidden gem or a famous landmark?",
      keywords: ["a hidden gem|hidden gem|a landmark|landmark|off the beaten track", "tourists"],
      minKeywords: 1,
      grammar: [],
      minWords: 8
    },
    {
      ask: "What's the best time to visit?",
      keywords: ["visit", "morning|night|summer|winter|weekend|december"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 8,
      hint: "Give a reason: The best time is in winter because it's not crowded."
    },
    {
      ask: "Why is this place special to you?",
      keywords: ["special", "unforgettable|breathtaking", "memories"],
      minKeywords: 1,
      grammar: ["relative basic"],
      minWords: 10,
      hint: "Use where: It's the place where I spent every summer as a child."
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
  vocab: ["breathtaking", "picturesque", "lively", "peaceful", "crowded", "cobblestone streets", "a viewpoint", "a waterfall", "a hidden gem", "off the beaten track", "surrounded by", "located in", "the atmosphere", "a landmark", "unforgettable"],
  goodbye: "That's all from me. Thanks for the chat! Look at your results below, then download your conversation and send it to your adviser."
};
