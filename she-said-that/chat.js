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
                "reported"              reported speech (She said that…, He told me…)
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
  bot: { name: "Tom", initials: "T", voice: "m" },
  hello: [
    "Hi, I'm Tom! Today we're talking about reported speech.",
    "I'll ask you seven questions. Answer with one, two or three sentences. Ready? Let's start!"
  ],
  questions: [
    {
      ask: "Tell me about a recent conversation with a friend.",
      keywords: ["talk to|conversation", "friend|mother|brother|sister"],
      minKeywords: 1,
      grammar: ["reported"],
      minWords: 10,
      hint: "Report it: My friend told me that she was moving to Mexico City."
    },
    {
      ask: "What big news did someone tell you recently?",
      keywords: ["big news|news", "announce|tell"],
      minKeywords: 1,
      grammar: ["reported"],
      minWords: 8,
      hint: "Report it: My sister said that she was pregnant!"
    },
    {
      ask: "Has anyone told you a secret? Don't tell me what it is! How did they say it?",
      keywords: ["a secret|secret", "whisper", "keep it to yourself"],
      minKeywords: 1,
      grammar: ["reported"],
      minWords: 8,
      hint: "Report it: She whispered that it was a secret."
    },
    {
      ask: "What did you reply?",
      keywords: ["reply|answer", "promise|said|told"],
      minKeywords: 1,
      grammar: ["reported"],
      minWords: 8,
      hint: "Report it: I told her that I wouldn't tell anyone."
    },
    {
      ask: "Do you think gossip is harmful?",
      keywords: ["gossip", "a rumor|rumor|rumour", "spread"],
      minKeywords: 1,
      grammar: ["opinion"],
      minWords: 8,
      hint: "Give your opinion: I think gossip is harmful because rumors spread quickly."
    },
    {
      ask: "What did your teacher say to the class last week?",
      keywords: ["teacher", "said|told|explained|mentioned"],
      minKeywords: 1,
      grammar: ["reported"],
      minWords: 8,
      hint: "Report it: My teacher said that the exam would be on Friday."
    },
    {
      ask: "Apparently, what's the latest news in your city?",
      keywords: ["apparently|according to", "city|news"],
      minKeywords: 1,
      grammar: [],
      minWords: 8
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
  vocab: ["gossip", "a rumor", "big news", "announce", "mention", "explain", "admit", "claim", "reply", "whisper", "a secret", "spread", "according to", "apparently", "keep it to yourself"],
  goodbye: "That's all from me. Thanks for the chat! Look at your results below, then download your conversation and send it to your adviser."
};
