/* Chatbot conversation for this unit (Speaking → "Talk with Leo").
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
                "passive adv"           advanced passives (needs to be done, being tested…)
                "passive"               the passive
                "opinion"               giving your opinion
                (the full list is in assets/unit.js → CHAT_GRAMMAR)
     minWords   the shortest acceptable answer (in words)
     hint       what the bot says if the grammar is missing
     reactions  (optional) replies for this question when the answer is good
   reactions  general replies for good answers (one is chosen at random)
   vocab      unit vocabulary for the final summary ("used" / "not used yet")
   goodbye    what the bot says at the end
   After editing, change chat.js?v=N to the next number in index.html. */
window.CHAT = {
  bot: { name: "Leo", initials: "L", voice: "m" },
  hello: [
    "Hi, I'm Leo! Today we're talking about the news.",
    "I'll ask you seven questions. Answer with one, two or three sentences. Ready? Let's start!"
  ],
  questions: [
    {
      ask: "What's an important news story this week?",
      keywords: ["news", "city|country|world", "announce"],
      minKeywords: 1,
      grammar: ["passive adv"],
      minWords: 8,
      hint: "Use the passive: A new hospital has been opened in my city."
    },
    {
      ask: "Imagine a fire in a building. Report it like a news anchor.",
      keywords: ["residents", "evacuate|rescue", "fire"],
      minKeywords: 1,
      grammar: ["passive adv"],
      minWords: 8,
      hint: "Use the passive: Fifty residents have been evacuated."
    },
    {
      ask: "What is being investigated by the police in your city?",
      keywords: ["investigate", "police|authorities", "crime|robbery"],
      minKeywords: 1,
      grammar: ["passive"],
      minWords: 8,
      hint: "Use the passive: A robbery is being investigated by the police."
    },
    {
      ask: "What will be built or opened in your city soon?",
      keywords: ["build|open", "bridge|hospital|metro|park|school"],
      minKeywords: 1,
      grammar: ["passive adv"],
      minWords: 8,
      hint: "Use the future passive: A new metro line will be opened next year."
    },
    {
      ask: "What should be done about traffic or pollution?",
      keywords: ["traffic|pollution", "should"],
      minKeywords: 1,
      grammar: ["passive adv"],
      minWords: 8,
      hint: "Use a modal passive: More bike lanes should be built."
    },
    {
      ask: "Do you trust TV news anchors?",
      keywords: ["an anchor|anchor|a correspondent|correspondent", "trust", "reliable"],
      minKeywords: 1,
      grammar: ["opinion"],
      minWords: 8,
      hint: "Give your opinion: I think most anchors are reliable, but…"
    },
    {
      ask: "End your news bulletin.",
      keywords: ["that's all for tonight|that's all", "good night|thank you"],
      minKeywords: 1,
      grammar: [],
      minWords: 4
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
  vocab: ["breaking news", "a headline", "an anchor", "a correspondent", "an eyewitness", "residents", "authorities", "evacuate", "rescue", "injure", "arrest", "launch", "announce", "investigate", "a press conference"],
  goodbye: "That's all from me. Thanks for the chat! Look at your results below, then download your conversation and send it to your adviser."
};
