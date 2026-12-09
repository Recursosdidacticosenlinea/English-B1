/* Chatbot conversation for this unit (Speaking → "Talk with Sam").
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
  bot: { name: "Sam", initials: "S", voice: "m" },
  hello: [
    "Hi, I'm Sam! Today we're talking about health problems and advice.",
    "I'll ask you seven questions. Answer with one, two or three sentences. Ready? Let's start!"
  ],
  questions: [
    {
      ask: "I have a terrible headache. What should I do?",
      keywords: ["a headache|headache", "painkillers|rest|water"],
      minKeywords: 1,
      grammar: ["advice"],
      minWords: 6,
      hint: "Give advice: You should take a painkiller and get some rest."
    },
    {
      ask: "I have a sore throat and a cough.",
      keywords: ["a sore throat|sore throat|a cough|cough", "tea|honey|home remedy"],
      minKeywords: 1,
      grammar: ["advice"],
      minWords: 6,
      hint: "Give advice: If I were you, I'd drink tea with honey."
    },
    {
      ask: "I think I sprained my ankle playing football.",
      keywords: ["a sprained ankle|sprained ankle|ankle", "an ice pack|ice", "doctor"],
      minKeywords: 1,
      grammar: ["advice"],
      minWords: 6,
      hint: "Give advice: You'd better put an ice pack on it."
    },
    {
      ask: "What home remedy does your family use?",
      keywords: ["a home remedy|home remedy", "grandmother|mother|family", "tea|lemon|honey"],
      minKeywords: 1,
      grammar: [],
      minWords: 8
    },
    {
      ask: "I'm always stressed, and I have no time to exercise.",
      keywords: ["stress|stressed", "exercise|walk|yoga|break"],
      minKeywords: 1,
      grammar: ["advice"],
      minWords: 8,
      hint: "Give advice: Why don't you try a short walk after lunch?"
    },
    {
      ask: "I feel dizzy. Should I go to the doctor?",
      keywords: ["dizzy", "doctor|prescription", "rest|water"],
      minKeywords: 1,
      grammar: ["advice"],
      minWords: 6,
      hint: "Give advice: You ought to see a doctor if it doesn't stop."
    },
    {
      ask: "What's the best advice you've ever had about health?",
      keywords: ["advice", "recover|rest|sleep|eat"],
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
  vocab: ["a sore throat", "a cough", "a runny nose", "a fever", "a headache", "a sprained ankle", "a rash", "an allergy", "dizzy", "a prescription", "painkillers", "a home remedy", "get some rest", "an ice pack", "recover"],
  goodbye: "That's all from me. Thanks for the chat! Look at your results below, then download your conversation and send it to your adviser."
};
