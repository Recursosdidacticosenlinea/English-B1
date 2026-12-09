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
                "second conditional"    second conditional (If I were…, I would…)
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
  bot: { name: "Clara", initials: "C", voice: "f" },
  hello: [
    "Hi, I'm Clara! Today we're talking about money and dreams.",
    "I'll ask you seven questions. Answer with one, two or three sentences. Ready? Let's start!"
  ],
  questions: [
    {
      ask: "What would you do if you won the lottery?",
      keywords: ["win the lottery|win", "buy|travel|donate"],
      minKeywords: 1,
      grammar: ["second conditional"],
      minWords: 10,
      hint: "Use the second conditional: If I won the lottery, I'd buy a house for my parents."
    },
    {
      ask: "Would you quit your job or keep studying?",
      keywords: ["quit your job|quit my job|quit", "study|work"],
      minKeywords: 1,
      grammar: ["second conditional"],
      minWords: 8,
      hint: "Use would: If I were a millionaire, I wouldn't quit my studies."
    },
    {
      ask: "Would you give money to a charity? Which one?",
      keywords: ["donate", "a charity|charity", "animals|children|hospital"],
      minKeywords: 1,
      grammar: ["second conditional"],
      minWords: 8,
      hint: "Use would: If I won, I'd donate money to a children's hospital."
    },
    {
      ask: "Where would you live if you could live anywhere?",
      keywords: ["live", "country|city|beach|mountains"],
      minKeywords: 1,
      grammar: ["second conditional"],
      minWords: 8,
      hint: "Use the second conditional: If I could live anywhere, I'd live in Italy."
    },
    {
      ask: "What would you do if you were the president for one day?",
      keywords: ["president", "change|help|school|health"],
      minKeywords: 1,
      grammar: ["second conditional"],
      minWords: 10,
      hint: "Use If I were: If I were the president, I'd make universities free."
    },
    {
      ask: "Can you afford everything you want now?",
      keywords: ["afford", "save up for|save", "be broke|broke"],
      minKeywords: 1,
      grammar: [],
      minWords: 8
    },
    {
      ask: "Do you think money makes people happy?",
      keywords: ["happy|happiness", "money", "fortune"],
      minKeywords: 1,
      grammar: ["opinion"],
      minWords: 10,
      hint: "Give your opinion: I don't think money makes people happy because…"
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
  vocab: ["win the lottery", "a millionaire", "a fortune", "invest", "donate", "a charity", "afford", "quit your job", "retire", "a mansion", "luxury", "be broke", "spend money on", "save up for", "share"],
  goodbye: "That's all from me. Thanks for the chat! Look at your results below, then download your conversation and send it to your adviser."
};
