/* Chatbot conversation for this unit (Speaking → "Talk with Nora").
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
                "prefer"                preferences (prefer… to, would rather)
                (the full list is in assets/unit.js → CHAT_GRAMMAR)
     minWords   the shortest acceptable answer (in words)
     hint       what the bot says if the grammar is missing
     reactions  (optional) replies for this question when the answer is good
   reactions  general replies for good answers (one is chosen at random)
   vocab      unit vocabulary for the final summary ("used" / "not used yet")
   goodbye    what the bot says at the end
   After editing, change chat.js?v=N to the next number in index.html. */
window.CHAT = {
  bot: { name: "Nora", initials: "N", voice: "f" },
  hello: [
    "Hi, I'm Nora! Today we're talking about choices and preferences.",
    "I'll ask you seven questions. Answer with one, two or three sentences. Ready? Let's start!"
  ],
  questions: [
    {
      ask: "Would you rather live in the city or the country?",
      keywords: ["city|country", "live"],
      minKeywords: 1,
      grammar: ["prefer"],
      minWords: 8,
      hint: "Use would rather: I'd rather live in the country because it's quieter."
    },
    {
      ask: "Would you rather travel by plane or by bus?",
      keywords: ["plane|bus", "travel"],
      minKeywords: 1,
      grammar: ["prefer"],
      minWords: 8,
      hint: "Use would rather… than: I'd rather travel by plane than by bus."
    },
    {
      ask: "Do you prefer shopping online or in stores?",
      keywords: ["online|store|stores|shop", "prefer"],
      minKeywords: 1,
      grammar: ["prefer"],
      minWords: 8,
      hint: "Use prefer… to: I prefer shopping online to going to stores."
    },
    {
      ask: "Do you buy second-hand clothes or fast fashion?",
      keywords: ["second-hand|fast fashion|a brand|brand", "clothes"],
      minKeywords: 1,
      grammar: [],
      minWords: 8
    },
    {
      ask: "Would you pay more for local or fair-trade products?",
      keywords: ["local products|fair trade|good quality|worth the money", "pay"],
      minKeywords: 1,
      grammar: ["prefer"],
      minWords: 8,
      hint: "Use would prefer to: I'd prefer to pay more for good quality."
    },
    {
      ask: "Have you ever bought something overpriced or on impulse?",
      keywords: ["overpriced|impulse buying|impulse", "a refund|refund|a receipt|receipt"],
      minKeywords: 1,
      grammar: [],
      minWords: 8
    },
    {
      ask: "Would you rather have a big party or a small dinner?",
      keywords: ["party|dinner", "friends|family"],
      minKeywords: 1,
      grammar: ["prefer"],
      minWords: 8,
      hint: "Use would rather: I'd rather have a small dinner with my family."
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
  vocab: ["a bargain", "second-hand", "a brand", "fast fashion", "fair trade", "local products", "a consumer", "good quality", "long-lasting", "disposable", "impulse buying", "a receipt", "a refund", "worth the money", "overpriced"],
  goodbye: "That's all from me. Thanks for the chat! Look at your results below, then download your conversation and send it to your adviser."
};
