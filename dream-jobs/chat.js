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
                "because"               giving reasons (because…)
                "verb ing"              verb + -ing (enjoy, avoid, don't mind…)
                "verb to"               verb + to (want to, hope to, plan to…)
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
  bot: { name: "Sam", initials: "S", voice: "m" },
  hello: [
    "Hi, I'm Sam! Today we're talking about dream jobs and careers.",
    "I'll ask you seven questions. Answer with one, two or three sentences. Ready? Let's start!"
  ],
  questions: [
    {
      ask: "What's your dream job?",
      keywords: ["work as|job|career", "dream"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 8,
      hint: "Give a reason: My dream job is to be a nurse because I like helping people."
    },
    {
      ask: "What do you enjoy doing at work or school?",
      keywords: ["enjoy", "work|study|help|team|people"],
      minKeywords: 1,
      grammar: ["verb ing"],
      minWords: 8,
      hint: "Use enjoy + -ing: I really enjoy working with people."
    },
    {
      ask: "What can't you stand doing?",
      keywords: ["can't stand|hate|avoid", "meeting|deadline|paperwork|traffic"],
      minKeywords: 1,
      grammar: ["verb ing"],
      minWords: 8,
      hint: "Use can't stand + -ing: I can't stand doing paperwork."
    },
    {
      ask: "Would you prefer a full-time job or a freelance job?",
      keywords: ["full-time|part-time|freelance|be self-employed", "flexible hours", "salary"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 10,
      hint: "Give a reason: I'd prefer freelance work because of the flexible hours."
    },
    {
      ask: "What are you planning to do to get your dream job?",
      keywords: ["plan|planning", "internship|degree|course|experience"],
      minKeywords: 1,
      grammar: ["verb to"],
      minWords: 8,
      hint: "Use plan / hope / want + to: I'm planning to do an internship next year."
    },
    {
      ask: "Is a well-paid job more important than a rewarding job?",
      keywords: ["well-paid", "rewarding", "salary|money"],
      minKeywords: 1,
      grammar: ["opinion"],
      minWords: 10,
      hint: "Give your opinion: I think a rewarding job is more important because…"
    },
    {
      ask: "Would you like to work outdoors or in an office?",
      keywords: ["work outdoors|outdoors", "office", "colleague"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 8,
      hint: "Give a reason: I'd like to work outdoors because I love nature."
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
  vocab: ["salary", "career", "full-time", "part-time", "freelance", "promotion", "internship", "colleague", "deadline", "rewarding", "demanding", "well-paid", "flexible hours", "work outdoors", "be self-employed"],
  goodbye: "That's all from me. Thanks for the chat! Look at your results below, then download your conversation and send it to your adviser."
};
