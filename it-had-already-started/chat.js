/* Chatbot conversation for this unit (Speaking → "Talk with Nora").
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
                "past perfect"          past perfect (had + participle)
                "past continuous"       past continuous (was …-ing)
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
  bot: { name: "Nora", initials: "N", voice: "f" },
  hello: [
    "Hi, I'm Nora! Today we're talking about things that went wrong.",
    "I'll ask you seven questions. Answer with one, two or three sentences. Ready? Let's start!"
  ],
  questions: [
    {
      ask: "Tell me about a time you arrived late for something important.",
      keywords: ["late", "traffic jam|miss the bus|oversleep", "class|exam|meeting|flight"],
      minKeywords: 1,
      grammar: ["past perfect"],
      minWords: 10,
      hint: "Use the past perfect: When I arrived, the exam had already started."
    },
    {
      ask: "Have you ever forgotten something important at home? What happened?",
      keywords: ["forget|leave behind", "phone|keys|wallet|homework|passport", "realize"],
      minKeywords: 1,
      grammar: ["past perfect"],
      minWords: 10,
      hint: "Use the past perfect: I realized I had left my keys at home."
    },
    {
      ask: "Tell me about a time something sold out or ran out.",
      keywords: ["sell out|run out of", "tickets|food|battery|money"],
      minKeywords: 1,
      grammar: ["past perfect"],
      minWords: 8,
      hint: "Use by the time: By the time I got there, the tickets had sold out."
    },
    {
      ask: "Has your car or phone ever broken down at a bad moment?",
      keywords: ["break down|a dead battery|dead battery", "get stuck", "car|phone|bus"],
      minKeywords: 1,
      grammar: ["past continuous"],
      minWords: 10,
      hint: "Set the scene: I was driving to work when my car broke down."
    },
    {
      ask: "What had you done before an important exam or interview?",
      keywords: ["before", "study|prepare|practice|sleep|review"],
      minKeywords: 1,
      grammar: ["past perfect"],
      minWords: 8,
      hint: "Use the past perfect: Before the interview, I had practiced my answers."
    },
    {
      ask: "Tell me about a plan that was cancelled.",
      keywords: ["cancel", "disaster", "rain|sick|problem"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 8,
      hint: "Give a reason: It was cancelled because the teacher was sick."
    },
    {
      ask: "What did you learn from that disaster?",
      keywords: ["lesson|learn", "next time", "early|earlier|check|careful"],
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
  vocab: ["miss the bus", "oversleep", "forget", "leave behind", "sell out", "run out of", "break down", "get stuck", "realize", "turn up", "cancel", "be too late", "a traffic jam", "a dead battery", "a disaster"],
  goodbye: "That's all from me. Thanks for the chat! Look at your results below, then download your conversation and send it to your adviser."
};
