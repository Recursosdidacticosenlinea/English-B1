/* Chatbot conversation for this unit (Speaking → "Talk with Clara").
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
                "past continuous"       past continuous (was …-ing)
                "because"               giving reasons (because…)
                "past perfect"          past perfect (had + participle)
                "advice"                giving advice (should, had better, If I were you…)
                (the full list is in assets/unit.js → CHAT_GRAMMAR)
     minWords   the shortest acceptable answer (in words)
     hint       what the bot says if the grammar is missing
     reactions  (optional) replies for this question when the answer is good
   reactions  general replies for good answers (one is chosen at random)
   vocab      unit vocabulary for the final summary ("used" / "not used yet")
   goodbye    what the bot says at the end
   After editing, change chat.js?v=N to the next number in index.html. */
window.CHAT = {
  bot: { name: "Clara", initials: "C", voice: "f" },
  hello: [
    "Hi, I'm Clara! Today we're talking about friends and relationships.",
    "I'll ask you seven questions. Answer with one, two or three sentences. Ready? Let's start!"
  ],
  questions: [
    {
      ask: "Tell me about a good friend. How did you meet?",
      keywords: ["meet", "grow up", "school|university|work|neighborhood"],
      minKeywords: 1,
      grammar: ["past continuous"],
      minWords: 10,
      hint: "Set the scene: We were studying at the same school when we met."
    },
    {
      ask: "Why do you get on well with this friend?",
      keywords: ["get on well with|get on with", "count on", "funny|kind|reliable|similar"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 10,
      hint: "Give a reason: We get on well because we have the same sense of humor."
    },
    {
      ask: "Have you ever fallen out with a friend? What happened?",
      keywords: ["fall out", "argue|argument", "make up"],
      minKeywords: 1,
      grammar: [],
      minWords: 10
    },
    {
      ask: "How did you make up?",
      keywords: ["make up", "apologize|sorry", "talk"],
      minKeywords: 1,
      grammar: ["past perfect"],
      minWords: 8,
      hint: "Use the past perfect: We made up after we had talked about the problem."
    },
    {
      ask: "Who do you look up to, and why?",
      keywords: ["look up to", "admire", "mother|father|teacher|friend|grandmother|brother|sister"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 8,
      hint: "Give a reason: I look up to my sister because she's very brave."
    },
    {
      ask: "What's something you can't put up with in a friend?",
      keywords: ["put up with", "let someone down", "lie|lies|rude|selfish"],
      minKeywords: 1,
      grammar: [],
      minWords: 8
    },
    {
      ask: "What's your best advice for keeping a friendship strong?",
      keywords: ["catch up with|catch up", "get together", "count on", "talk|listen"],
      minKeywords: 1,
      grammar: ["advice"],
      minWords: 10,
      hint: "Give advice: You should get together often and listen to each other."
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
  vocab: ["get on  with", "fall out", "make up", "break up", "let  down", "put up with", "look up to", "count on", "ask  out", "go out", "bring  up", "grow up", "get together", "give up on", "catch up"],
  goodbye: "That's all from me. Thanks for the chat! Look at your results below, then download your conversation and send it to your adviser."
};
