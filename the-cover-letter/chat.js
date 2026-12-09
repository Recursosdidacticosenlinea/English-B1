/* Chatbot conversation for this unit (Speaking → "Talk with Leo").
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
                "formal"                formal phrases (I am writing to…, I would like to…)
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
  bot: { name: "Leo", initials: "L", voice: "m" },
  hello: [
    "Hi, I'm Leo! Today we're talking about formal applications.",
    "I'll ask you seven questions. Answer with one, two or three sentences. Ready? Let's start!"
  ],
  questions: [
    {
      ask: "Imagine a job interview. Introduce yourself formally.",
      keywords: ["good morning|good afternoon", "my name is", "i am currently"],
      minKeywords: 1,
      grammar: ["formal"],
      minWords: 8,
      hint: "Speak formally: Good morning. My name is Ana López, and I am currently studying nursing."
    },
    {
      ask: "Which job or internship would you like to apply for?",
      keywords: ["apply for", "internship|job|position", "company"],
      minKeywords: 1,
      grammar: ["formal"],
      minWords: 8,
      hint: "Speak formally: I would like to apply for the internship at your company."
    },
    {
      ask: "Tell me about your studies.",
      keywords: ["i am currently studying|studying", "university|degree|semester"],
      minKeywords: 1,
      grammar: [],
      minWords: 8
    },
    {
      ask: "What experience do you have?",
      keywords: ["i have experience in|experience", "work|job|volunteer"],
      minKeywords: 1,
      grammar: ["formal"],
      minWords: 8,
      hint: "Speak formally: I have experience in customer service."
    },
    {
      ask: "Why are you a good candidate?",
      keywords: ["good candidate|candidate", "skills|responsible|hard-working|reliable"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 10,
      hint: "Give a reason: I believe I am a good candidate because I am very responsible."
    },
    {
      ask: "Say this formally: Hey, can you call me back?",
      keywords: ["i would be grateful if|do not hesitate|contact me", "please"],
      minKeywords: 1,
      grammar: ["formal"],
      minWords: 6,
      hint: "Speak formally: I would be grateful if you could contact me."
    },
    {
      ask: "End your application politely.",
      keywords: ["thank you for your time", "i look forward to hearing from you", "i am available for an interview"],
      minKeywords: 1,
      grammar: ["formal"],
      minWords: 6,
      hint: "Speak formally: Thank you for your time. I look forward to hearing from you."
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
  vocab: ["dear sir or madam", "dear ms pérez", "i am writing to apply for", "i am writing to enquire about", "i saw your advertisement on", "i am currently studying", "i have experience in", "i would be grateful if", "please find attached my cv", "i am available for an interview", "do not hesitate to contact me", "i look forward to hearing from you", "yours sincerely", "yours faithfully", "best regards"],
  goodbye: "That's all from me. Thanks for the chat! Look at your results below, then download your conversation and send it to your adviser."
};
