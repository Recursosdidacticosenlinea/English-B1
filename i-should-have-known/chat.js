/* Chatbot conversation for this unit (Speaking → "Talk with Raj").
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
                "past modal"            past modals (must have, should have…)
                "wish perfect"          wish + past perfect (I wish I had…)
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
  bot: { name: "Raj", initials: "R", voice: "m" },
  hello: [
    "Hi, I'm Raj! Today we're talking about mistakes and regrets.",
    "I'll ask you seven questions. Answer with one, two or three sentences. Ready? Let's start!"
  ],
  questions: [
    {
      ask: "Tell me about a mistake you made.",
      keywords: ["a mistake|mistake", "careless|impulsive", "regret"],
      minKeywords: 1,
      grammar: ["past modal"],
      minWords: 10,
      hint: "Use should have: I should have checked the date before I bought the tickets."
    },
    {
      ask: "What shouldn't you have done?",
      keywords: ["shouldn't", "trust|buy|say|spend"],
      minKeywords: 1,
      grammar: ["past modal"],
      minWords: 8,
      hint: "Use shouldn't have: I shouldn't have trusted that website."
    },
    {
      ask: "Have you or someone you know ever fallen for a scam?",
      keywords: ["a scam|scam", "too good to be true", "money|online"],
      minKeywords: 1,
      grammar: [],
      minWords: 10
    },
    {
      ask: "What do you wish you had done differently?",
      keywords: ["wish", "differently|earlier|before"],
      minKeywords: 1,
      grammar: ["wish perfect"],
      minWords: 8,
      hint: "Use wish + past perfect: I wish I had studied more."
    },
    {
      ask: "Tell me about a mistake a friend or famous person made.",
      keywords: ["friend|famous|actor|singer|player", "mistake"],
      minKeywords: 1,
      grammar: ["past modal"],
      minWords: 10,
      hint: "Use should have: He should have apologized sooner."
    },
    {
      ask: "Have you ever learned something the hard way?",
      keywords: ["learn the hard way|the hard way", "lesson"],
      minKeywords: 1,
      grammar: [],
      minWords: 8
    },
    {
      ask: "Are you hard on yourself when you make mistakes?",
      keywords: ["be hard on yourself|hard on myself", "think twice", "lesson|learn"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 8,
      hint: "Give a reason: I'm hard on myself because I want to be perfect."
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
  vocab: ["a mistake", "regret", "a scam", "trust", "a lesson", "blame", "apologize", "embarrassing", "careless", "impulsive", "think twice", "learn the hard way", "hindsight", "too good to be true", "be hard on yourself"],
  goodbye: "That's all from me. Thanks for the chat! Look at your results below, then download your conversation and send it to your adviser."
};
