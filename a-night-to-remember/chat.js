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
                "past continuous"       past continuous (was …-ing)
                "past perfect"          past perfect (had + participle)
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
    "Hi, I'm Raj! Today we're talking about stories and narrative tenses.",
    "I'll ask you seven questions. Answer with one, two or three sentences. Ready? Let's start!"
  ],
  questions: [
    {
      ask: "Tell me about a strange, funny or scary night you remember.",
      keywords: ["scary|spooky|funny|strange", "night"],
      minKeywords: 1,
      grammar: ["past continuous"],
      minWords: 10,
      hint: "Set the scene: It was a dark night and I was walking home alone."
    },
    {
      ask: "What was happening around you? Describe the scene.",
      keywords: ["pitch dark|dark", "quiet|creak|whisper", "street|house|room"],
      minKeywords: 1,
      grammar: ["past continuous"],
      minWords: 10,
      hint: "Describe the background: The wind was blowing and the dogs were barking."
    },
    {
      ask: "What happened suddenly?",
      keywords: ["suddenly", "scream|creak|noise|light", "terrified|scared"],
      minKeywords: 1,
      grammar: [],
      minWords: 8
    },
    {
      ask: "What had happened before that moment?",
      keywords: ["before", "earlier|already"],
      minKeywords: 1,
      grammar: ["past perfect"],
      minWords: 8,
      hint: "Use the past perfect: Before that, my friends had told me a ghost story."
    },
    {
      ask: "How did you feel at first, and how did you feel later?",
      keywords: ["at first", "terrified|scared|nervous|relieved", "later|a few minutes later"],
      minKeywords: 1,
      grammar: [],
      minWords: 10
    },
    {
      ask: "How did the story end?",
      keywords: ["in the end|luckily|unfortunately|to my surprise", "finally"],
      minKeywords: 1,
      grammar: [],
      minWords: 8
    },
    {
      ask: "Do you enjoy scary stories or films? Why?",
      keywords: ["spooky|scary", "story|film|movie"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 8,
      hint: "Give a reason: I love them because they're exciting."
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
  vocab: ["suddenly", "at first", "meanwhile", "a few minutes later", "luckily", "unfortunately", "in the end", "to my surprise", "terrified", "whisper", "scream", "creak", "a flashlight", "pitch dark", "spooky"],
  goodbye: "That's all from me. Thanks for the chat! Look at your results below, then download your conversation and send it to your adviser."
};
