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
                "because"               giving reasons (because…)
                "comparative"           comparatives (much cheaper than, not as… as)
                "so such"               so… that / such a… that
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
    "Hi, I'm Raj! Today we're talking about accommodation.",
    "I'll ask you seven questions. Answer with one, two or three sentences. Ready? Let's start!"
  ],
  questions: [
    {
      ask: "Where do you usually stay when you travel?",
      keywords: ["a hostel|hostel|hotel|a cabin|cabin|a campsite|campsite|resort|vacation rental|family|friends", "stay"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 8,
      hint: "Give a reason: I usually stay in hostels because they're cheap."
    },
    {
      ask: "Compare a hotel and a hostel.",
      keywords: ["hotel", "hostel", "cheap|expensive|comfortable|spacious"],
      minKeywords: 1,
      grammar: ["comparative"],
      minWords: 8,
      hint: "Use a comparative: A hostel is much cheaper than a hotel."
    },
    {
      ask: "Is camping as comfortable as staying in a hotel?",
      keywords: ["campsite|camping", "comfortable", "hotel"],
      minKeywords: 1,
      grammar: ["comparative"],
      minWords: 8,
      hint: "Use not as… as: Camping isn't nearly as comfortable as a hotel."
    },
    {
      ask: "What's important for you in a place to stay?",
      keywords: ["breakfast included|good value|cozy|spacious|location", "price"],
      minKeywords: 1,
      grammar: [],
      minWords: 8
    },
    {
      ask: "Have you ever stayed in a really basic place?",
      keywords: ["basic", "a shared bathroom|shared bathroom|small|dirty"],
      minKeywords: 1,
      grammar: ["so such"],
      minWords: 8,
      hint: "Use so or such: It was so basic that there was no hot water."
    },
    {
      ask: "Do you prefer all-inclusive resorts? Why?",
      keywords: ["all-inclusive", "resort", "food|pool|relax"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 8,
      hint: "Give a reason: I prefer them because I don't have to plan anything."
    },
    {
      ask: "Where would you choose for a weekend trip?",
      keywords: ["weekend", "cabin|hotel|hostel|resort", "choose"],
      minKeywords: 1,
      grammar: ["comparative"],
      minWords: 10,
      hint: "Use a comparative: A cabin is far more relaxing than a hotel."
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
  vocab: ["a hostel", "a cabin", "a campsite", "a resort", "a vacation rental", "a single|double room", "a shared bathroom", "check in|check out", "fully booked", "all-inclusive", "breakfast included", "spacious", "cozy", "basic", "good value"],
  goodbye: "That's all from me. Thanks for the chat! Look at your results below, then download your conversation and send it to your adviser."
};
