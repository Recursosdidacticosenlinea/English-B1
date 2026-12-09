/* Chatbot conversation for this unit (Speaking → "Talk with Mia").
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
                "question tag"          question tags (…, isn't it?)
                "because"               giving reasons (because…)
                "so do i"               agreeing (So do I / Neither do I / Me too)
                (the full list is in assets/unit.js → CHAT_GRAMMAR)
     minWords   the shortest acceptable answer (in words)
     hint       what the bot says if the grammar is missing
     reactions  (optional) replies for this question when the answer is good
   reactions  general replies for good answers (one is chosen at random)
   vocab      unit vocabulary for the final summary ("used" / "not used yet")
   goodbye    what the bot says at the end
   After editing, change chat.js?v=N to the next number in index.html. */
window.CHAT = {
  bot: { name: "Mia", initials: "M", voice: "f" },
  hello: [
    "Hi, I'm Mia! Today we're talking about small talk.",
    "I'll ask you seven questions. Answer with one, two or three sentences. Ready? Let's start!"
  ],
  questions: [
    {
      ask: "Lovely day, isn't it? What do you think of the weather today?",
      keywords: ["weather|day|sunny|cold|hot|rain|cloudy", "lovely|nice|great|beautiful|terrible"],
      minKeywords: 1,
      grammar: ["question tag"],
      minWords: 6,
      hint: "Use a question tag: It's a lovely day, isn't it?"
    },
    {
      ask: "What brings you here? Why are you studying English?",
      keywords: ["study|learn|english", "job|work|travel|university|future"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 8,
      hint: "Give a reason: I'm studying English because I need it for my job."
    },
    {
      ask: "I love coffee in the morning. And you?",
      keywords: ["coffee|tea|breakfast", "morning"],
      minKeywords: 1,
      grammar: ["so do i"],
      minWords: 2,
      hint: "Agree or disagree: So do I! / Me too! / I don't, actually."
    },
    {
      ask: "I don't like getting up early. Do you?",
      keywords: ["get up early|early|morning", "sleep"],
      minKeywords: 1,
      grammar: ["so do i"],
      minWords: 2,
      hint: "Answer: Neither do I! / Me neither. / I do, actually!"
    },
    {
      ask: "What do you do in your free time?",
      keywords: ["free time|weekend", "hobby|sport|music|read|watch|play|friends"],
      minKeywords: 1,
      grammar: [],
      minWords: 8
    },
    {
      ask: "You like music, don't you? What kind of music do you listen to?",
      keywords: ["music", "song|band|singer|pop|rock|jazz|reggaeton|classical|listen"],
      minKeywords: 1,
      grammar: ["question tag"],
      minWords: 6,
      hint: "Use a question tag back: Yes, I love pop. You like music too, don't you?"
    },
    {
      ask: "Now end our conversation politely.",
      keywords: ["nice talking|great talking", "keep in touch", "see you around|see you", "i'd better go|anyway"],
      minKeywords: 1,
      grammar: [],
      minWords: 5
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
  vocab: ["lovely day", "how do you know", "have you been here before", "what brings you here", "by the way", "tell me more", "that sounds interesting", "same here", "me neither", "what do you do", "it was nice talking to you", "anyway", "i'd better go", "let's keep in touch", "see you around"],
  goodbye: "That's all from me. Thanks for the chat! Look at your results below, then download your conversation and send it to your adviser."
};
