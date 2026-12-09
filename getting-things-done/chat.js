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
                "causative"             causatives (have it repaired, get someone to…)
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
    "Hi, I'm Tom! Today we're talking about services and repairs.",
    "I'll ask you seven questions. Answer with one, two or three sentences. Ready? Let's start!"
  ],
  questions: [
    {
      ask: "Where do you have your hair cut?",
      keywords: ["a haircut|haircut|hair cut", "salon|barber"],
      minKeywords: 1,
      grammar: ["causative"],
      minWords: 8,
      hint: "Use have something done: I have my hair cut at a small salon."
    },
    {
      ask: "Have you ever had something repaired?",
      keywords: ["repair|fix", "phone|car|shoes|computer", "a mechanic|mechanic"],
      minKeywords: 1,
      grammar: ["causative"],
      minWords: 8,
      hint: "Use had + something + done: Last month, I had my phone repaired."
    },
    {
      ask: "What do you do yourself instead of paying for it?",
      keywords: ["myself|diy|do it yourself", "clean|paint|cook|fix"],
      minKeywords: 1,
      grammar: [],
      minWords: 8
    },
    {
      ask: "Have you ever needed a plumber, electrician or locksmith?",
      keywords: ["a plumber|plumber|an electrician|electrician|a locksmith|locksmith", "house|kitchen|door|lights"],
      minKeywords: 1,
      grammar: [],
      minWords: 8
    },
    {
      ask: "What service are you getting done soon?",
      keywords: ["appointment|an appointment", "next week|soon"],
      minKeywords: 1,
      grammar: ["causative"],
      minWords: 8,
      hint: "Use get something done: I'm getting my car checked next week."
    },
    {
      ask: "If you had more money, what would you have done for you?",
      keywords: ["money", "clean|delivered|done"],
      minKeywords: 1,
      grammar: ["causative"],
      minWords: 8,
      hint: "Use have something done: If I had more money, I'd have my house cleaned."
    },
    {
      ask: "Do you ask for an estimate before a repair?",
      keywords: ["an estimate|estimate|a quote|quote", "price|expensive"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 8,
      hint: "Give a reason: I always ask for a quote because repairs can be expensive."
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
  vocab: ["a haircut", "a manicure", "a mechanic", "a garage", "dry-clean", "a tailor", "repair|fix", "deliver", "install", "a plumber", "an electrician", "a locksmith", "an appointment", "an estimate|a quote", "diy"],
  goodbye: "That's all from me. Thanks for the chat! Look at your results below, then download your conversation and send it to your adviser."
};
