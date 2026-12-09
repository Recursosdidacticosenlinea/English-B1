/* Chatbot conversation for this unit (Speaking → "Talk with Omar").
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
                "past continuous"       past continuous (was …-ing)
                "adj prep"              adjective + preposition (proud of, good at…)
                (the full list is in assets/unit.js → CHAT_GRAMMAR)
     minWords   the shortest acceptable answer (in words)
     hint       what the bot says if the grammar is missing
     reactions  (optional) replies for this question when the answer is good
   reactions  general replies for good answers (one is chosen at random)
   vocab      unit vocabulary for the final summary ("used" / "not used yet")
   goodbye    what the bot says at the end
   After editing, change chat.js?v=N to the next number in index.html. */
window.CHAT = {
  bot: { name: "Omar", initials: "O", voice: "m" },
  hello: [
    "Hi, I'm Omar! Today we're talking about feelings and emotions.",
    "I'll ask you seven questions. Answer with one, two or three sentences. Ready? Let's start!"
  ],
  questions: [
    {
      ask: "How are you feeling today? Why?",
      keywords: ["thrilled|relieved|proud|anxious|annoyed|tired|exhausted|happy|confused|grateful|upset|calm|excited", "today"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 8,
      hint: "Tell me why: I'm exhausted because I worked all day."
    },
    {
      ask: "Tell me about something that made you thrilled this year.",
      keywords: ["thrilled|excited|happy", "this year", "when"],
      minKeywords: 1,
      grammar: ["past continuous"],
      minWords: 10,
      hint: "Set the scene: I was having lunch when I got the news, and I was thrilled."
    },
    {
      ask: "What's a stressful situation you had recently? How did you feel?",
      keywords: ["stressful|stressed", "anxious|nervous|worried", "exam|work|job|interview"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 10,
      hint: "Give a reason: It was really stressful because I had three exams."
    },
    {
      ask: "Tell me about a time you felt embarrassed.",
      keywords: ["embarrassed|embarrassing", "people|class|party", "laugh|funny"],
      minKeywords: 1,
      grammar: [],
      minWords: 10
    },
    {
      ask: "What are you good at, and what are you afraid of?",
      keywords: ["good at|bad at", "afraid of|scared of", "proud of"],
      minKeywords: 1,
      grammar: ["adj prep"],
      minWords: 8,
      hint: "Use adjective + preposition: I'm good at cooking, but I'm afraid of spiders."
    },
    {
      ask: "Do you ever feel homesick or lonely? What helps you?",
      keywords: ["homesick|lonely", "family|friends", "call|music|walk"],
      minKeywords: 1,
      grammar: [],
      minWords: 10
    },
    {
      ask: "What are you proud of in your life?",
      keywords: ["proud of", "grateful", "achievement|family|studies|job"],
      minKeywords: 1,
      grammar: ["adj prep"],
      minWords: 8,
      hint: "Use proud of: I'm proud of my family and of finishing my degree."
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
  vocab: ["thrilled", "relieved", "proud", "anxious", "annoyed", "furious", "disappointed", "embarrassed", "confused", "exhausted", "grateful", "jealous", "lonely", "homesick", "upset"],
  goodbye: "That's all from me. Thanks for the chat! Look at your results below, then download your conversation and send it to your adviser."
};
