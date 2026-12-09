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
                "because"               giving reasons (because…)
                "contrast"              contrast linkers (whereas, nevertheless…)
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
    "Hi, I'm Ana! Today we're talking about books, films and series.",
    "I'll ask you seven questions. Answer with one, two or three sentences. Ready? Let's start!"
  ],
  questions: [
    {
      ask: "What's a book, film or series you'd recommend?",
      keywords: ["recommend", "book|film|movie|series|novel"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 8,
      hint: "Give a reason: I'd recommend it because it's a real page-turner."
    },
    {
      ask: "Where is it set, and what's it about?",
      keywords: ["it's set in|set in", "about", "main character"],
      minKeywords: 1,
      grammar: [],
      minWords: 10
    },
    {
      ask: "Who is the main character? What is he or she like?",
      keywords: ["main character", "brave|funny|smart|kind|strange", "character"],
      minKeywords: 1,
      grammar: [],
      minWords: 8
    },
    {
      ask: "What did you like and not like about it?",
      keywords: ["gripping|moving|well-written|predictable|slow-paced", "ending", "twist"],
      minKeywords: 1,
      grammar: ["contrast"],
      minWords: 10,
      hint: "Use although: Although the ending was predictable, it was very moving."
    },
    {
      ask: "Did it have a good ending or a twist?",
      keywords: ["ending|twist", "surprise|surprising|predictable"],
      minKeywords: 1,
      grammar: [],
      minWords: 8
    },
    {
      ask: "Despite its problems, why is it worth watching or reading?",
      keywords: ["despite|in spite of", "worth|recommend"],
      minKeywords: 1,
      grammar: ["contrast"],
      minWords: 8,
      hint: "Use despite: Despite the slow start, it's really gripping."
    },
    {
      ask: "How many stars out of five would you give it?",
      keywords: ["out of five|stars", "give"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 6,
      hint: "Give a reason: I'd give it four out of five because…"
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
  vocab: ["plot", "main character", "setting", "author", "chapter", "ending", "a page-turner", "gripping", "predictable", "moving", "well-written", "slow-paced", "a twist", "it's set in", "i'd recommend it"],
  goodbye: "That's all from me. Thanks for the chat! Look at your results below, then download your conversation and send it to your adviser."
};
