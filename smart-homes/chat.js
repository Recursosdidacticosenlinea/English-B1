/* Chatbot conversation for this unit (Speaking → "Talk with Ana").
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
                "time clause"           future time clauses (as soon as you…, it will…)
                "opinion"               giving your opinion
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
  bot: { name: "Ana", initials: "A", voice: "f" },
  hello: [
    "Hi, I'm Ana! Today we're talking about smart homes.",
    "I'll ask you seven questions. Answer with one, two or three sentences. Ready? Let's start!"
  ],
  questions: [
    {
      ask: "Do you have any smart devices at home?",
      keywords: ["a device|device|a voice assistant|voice assistant|a smart plug|smart plug|a robot vacuum|robot vacuum|a thermostat|thermostat", "home"],
      minKeywords: 1,
      grammar: [],
      minWords: 8
    },
    {
      ask: "Explain how a robot vacuum works.",
      keywords: ["a robot vacuum|robot vacuum", "a sensor|sensor|detect", "automatically"],
      minKeywords: 1,
      grammar: ["time clause"],
      minWords: 8,
      hint: "Use a time clause: When it detects dirt, it will clean automatically."
    },
    {
      ask: "What will happen as soon as you get home with a smart home?",
      keywords: ["as soon as", "lights|music|thermostat|door"],
      minKeywords: 1,
      grammar: ["time clause"],
      minWords: 8,
      hint: "Use as soon as: As soon as I get home, the lights will turn on."
    },
    {
      ask: "Imagine you sell a smart device. Present it to me.",
      keywords: ["a device|device", "an app|app", "control remotely|automatically|connect to wi-fi"],
      minKeywords: 1,
      grammar: ["time clause"],
      minWords: 10,
      hint: "Use a time clause: Once you've connected it to Wi-Fi, you'll control it from your phone."
    },
    {
      ask: "Are smart homes good for the environment?",
      keywords: ["energy-saving|energy saving|energy", "save"],
      minKeywords: 1,
      grammar: ["opinion"],
      minWords: 8,
      hint: "Give your opinion: I think they're good because they're energy-saving."
    },
    {
      ask: "What worries you about smart devices?",
      keywords: ["privacy", "data|camera|listen|hacker"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 8,
      hint: "Give a reason: I'm worried because they listen to everything."
    },
    {
      ask: "Would you like a fully smart home? Why?",
      keywords: ["smart home|smart", "comfortable|easy|expensive"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 8,
      hint: "Give a reason: I'd like one because it would make life easier."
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
  vocab: ["a device", "a sensor", "a voice assistant", "a smart plug", "a thermostat", "a robot vacuum", "detect", "connect to wi-fi", "control remotely", "automatically", "energy-saving", "an app", "a notification", "privacy", "a schedule"],
  goodbye: "That's all from me. Thanks for the chat! Look at your results below, then download your conversation and send it to your adviser."
};
