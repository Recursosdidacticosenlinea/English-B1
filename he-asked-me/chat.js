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
                "reported question"     reported questions (He asked me if…)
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
    "Hi, I'm Ana! Today we're talking about reported questions.",
    "I'll ask you seven questions. Answer with one, two or three sentences. Ready? Let's start!"
  ],
  questions: [
    {
      ask: "Think of a job interview. What did they ask you?",
      keywords: ["interview|interviewer", "asked"],
      minKeywords: 1,
      grammar: ["reported question"],
      minWords: 8,
      hint: "Report the question: They asked me why I wanted the job."
    },
    {
      ask: "At immigration, what questions do officers ask?",
      keywords: ["immigration|an officer|officer", "purpose of visit|visa|passport"],
      minKeywords: 1,
      grammar: ["reported question"],
      minWords: 8,
      hint: "Report it: The officer asked me what the purpose of my visit was."
    },
    {
      ask: "Have you met a very curious person at a party? What did they want to know?",
      keywords: ["curious", "party", "wanted to know|asked"],
      minKeywords: 1,
      grammar: ["reported question"],
      minWords: 8,
      hint: "Report it: He wanted to know where I lived."
    },
    {
      ask: "Report a yes or no question someone asked you.",
      keywords: ["asked", "if|whether"],
      minKeywords: 1,
      grammar: ["reported question"],
      minWords: 6,
      hint: "Use if or whether: She asked me if I had a car."
    },
    {
      ask: "What forms have you filled in recently?",
      keywords: ["fill in|form", "bank|school|visa|survey"],
      minKeywords: 1,
      grammar: [],
      minWords: 8
    },
    {
      ask: "What's the strangest question anyone has asked you?",
      keywords: ["strange|strangest", "question", "asked"],
      minKeywords: 1,
      grammar: ["reported question"],
      minWords: 8,
      hint: "Report it: Someone asked me whether I believed in ghosts."
    },
    {
      ask: "What did you ask your teacher or boss recently?",
      keywords: ["asked", "teacher|boss", "if|whether|when|what"],
      minKeywords: 1,
      grammar: ["reported question"],
      minWords: 8,
      hint: "Report it: I asked my boss if I could leave early."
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
  vocab: ["immigration", "customs", "an officer", "a form", "a visa", "purpose of visit", "declare", "a survey", "an interviewer", "an applicant", "a requirement", "proof of address", "fill in", "inquire", "wonder"],
  goodbye: "That's all from me. Thanks for the chat! Look at your results below, then download your conversation and send it to your adviser."
};
