/* Chatbot conversation for this unit (Speaking → "Talk with Ben").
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
                "wish past"             wish + past (I wish I could…)
                "wish would"            wish + would (I wish people would…)
                "second conditional"    second conditional (If I were…, I would…)
                "if only"               if only
                (the full list is in assets/unit.js → CHAT_GRAMMAR)
     minWords   the shortest acceptable answer (in words)
     hint       what the bot says if the grammar is missing
     reactions  (optional) replies for this question when the answer is good
   reactions  general replies for good answers (one is chosen at random)
   vocab      unit vocabulary for the final summary ("used" / "not used yet")
   goodbye    what the bot says at the end
   After editing, change chat.js?v=N to the next number in index.html. */
window.CHAT = {
  bot: { name: "Ben", initials: "B", voice: "m" },
  hello: [
    "Hi, I'm Ben! Today we're talking about wishes.",
    "I'll ask you seven questions. Answer with one, two or three sentences. Ready? Let's start!"
  ],
  questions: [
    {
      ask: "What do you wish you had right now?",
      keywords: ["wish", "car|time|money|house|dog"],
      minKeywords: 1,
      grammar: ["wish past"],
      minWords: 6,
      hint: "Use wish + past: I wish I had more free time."
    },
    {
      ask: "What do you wish you could do?",
      keywords: ["wish", "could", "speak|play|sing|fly|cook|drive"],
      minKeywords: 1,
      grammar: ["wish past"],
      minWords: 6,
      hint: "Use wish + could: I wish I could play the guitar."
    },
    {
      ask: "Is there anything you wish were different about your city?",
      keywords: ["wish", "city|town", "traffic|pollution|parks|safe"],
      minKeywords: 1,
      grammar: ["wish past"],
      minWords: 8,
      hint: "Use wish + past: I wish my city were safer."
    },
    {
      ask: "What annoying habit do you wish someone would stop?",
      keywords: ["wish", "would", "stop|brother|sister|neighbor|roommate"],
      minKeywords: 1,
      grammar: ["wish would"],
      minWords: 8,
      hint: "Use wish + would: I wish my brother would stop taking my clothes."
    },
    {
      ask: "If you met a genie, what would your three wishes be?",
      keywords: ["a genie|genie|three wishes", "wish|come true"],
      minKeywords: 1,
      grammar: ["second conditional"],
      minWords: 10,
      hint: "Use would: If I met a genie, I'd wish for health, money and love."
    },
    {
      ask: "Complete this: If only…",
      keywords: ["if only", "time|money|weekend|summer"],
      minKeywords: 1,
      grammar: ["if only"],
      minWords: 6,
      hint: "Try: If only it were the weekend!"
    },
    {
      ask: "Are you satisfied with your life right now?",
      keywords: ["be satisfied|satisfied", "real life", "lucky|happy"],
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
  vocab: ["a wish", "make a wish", "a dream", "frustrated", "envious", "fed up with", "if only", "lucky", "a genie", "three wishes", "a shooting star", "come true", "imaginary", "real life", "be satisfied"],
  goodbye: "That's all from me. Thanks for the chat! Look at your results below, then download your conversation and send it to your adviser."
};
