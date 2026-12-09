/* Chatbot conversation for this unit (Speaking → "Talk with Omar").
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
                "be used to"            be / get used to
                "used to"               used to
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
  bot: { name: "Omar", initials: "O", voice: "m" },
  hello: [
    "Hi, I'm Omar! Today we're talking about working and studying from home.",
    "I'll ask you seven questions. Answer with one, two or three sentences. Ready? Let's start!"
  ],
  questions: [
    {
      ask: "Do you work or study from home? How is it?",
      keywords: ["home office|from home|remote work|online", "hybrid"],
      minKeywords: 1,
      grammar: [],
      minWords: 8
    },
    {
      ask: "What are you used to doing every day?",
      keywords: ["routine", "morning|day|every day"],
      minKeywords: 1,
      grammar: ["be used to"],
      minWords: 8,
      hint: "Use be used to + -ing: I'm used to getting up at six."
    },
    {
      ask: "What would be hard to get used to if you worked from home?",
      keywords: ["get used to", "isolated|alone", "distraction"],
      minKeywords: 1,
      grammar: ["be used to"],
      minWords: 8,
      hint: "Use get used to: It would be hard to get used to working alone."
    },
    {
      ask: "What did you use to do before, that you don't do now?",
      keywords: ["used to", "now|but now", "commute|travel|bus"],
      minKeywords: 1,
      grammar: ["used to"],
      minWords: 8,
      hint: "Use used to: I used to commute for two hours, but now I work online."
    },
    {
      ask: "What distracts you when you work or study at home?",
      keywords: ["a distraction|distraction", "phone|family|tv|pets|noise", "productive"],
      minKeywords: 1,
      grammar: [],
      minWords: 8
    },
    {
      ask: "How do you keep a good work-life balance?",
      keywords: ["work-life balance", "log off", "routine|break|exercise"],
      minKeywords: 1,
      grammar: [],
      minWords: 10
    },
    {
      ask: "Would you prefer working from home or in an office?",
      keywords: ["home|office", "prefer", "hybrid"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 8,
      hint: "Give a reason: I'd prefer a hybrid model because I like seeing my colleagues."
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
  vocab: ["remote work", "home office", "commute", "video call", "mute|unmute", "screen time", "a distraction", "self-discipline", "work-life balance", "a routine", "isolated", "productive", "a time zone", "log on|log off", "hybrid"],
  goodbye: "That's all from me. Thanks for the chat! Look at your results below, then download your conversation and send it to your adviser."
};
