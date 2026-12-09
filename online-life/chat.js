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
                "because"               giving reasons (because…)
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
  bot: { name: "Mia", initials: "M", voice: "f" },
  hello: [
    "Hi, I'm Mia! Today we're talking about online life.",
    "I'll ask you seven questions. Answer with one, two or three sentences. Ready? Let's start!"
  ],
  questions: [
    {
      ask: "How many hours do you spend online every day?",
      keywords: ["hours", "online|phone|screen time"],
      minKeywords: 1,
      grammar: [],
      minWords: 8
    },
    {
      ask: "Which apps are really useful for you?",
      keywords: ["useful", "app|apps", "study|work|maps|bank"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 8,
      hint: "Give a reason: Maps is really useful because I get lost easily."
    },
    {
      ask: "Which apps or habits are pointless or addictive?",
      keywords: ["pointless|addictive|addiction", "scroll|a feed|feed"],
      minKeywords: 1,
      grammar: [],
      minWords: 8
    },
    {
      ask: "Do you worry about your privacy online?",
      keywords: ["privacy", "a password|password", "share"],
      minKeywords: 1,
      grammar: [],
      minWords: 8
    },
    {
      ask: "What do you think about cyberbullying and trolls?",
      keywords: ["cyberbullying|a troll|troll", "harmful|careful|block"],
      minKeywords: 1,
      grammar: ["opinion"],
      minWords: 8,
      hint: "Give your opinion: I think cyberbullying is very harmful."
    },
    {
      ask: "Would you try a digital detox? Why or why not?",
      keywords: ["a digital detox|digital detox|go offline", "fomo|miss"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 10,
      hint: "Give a reason: I'd try it because I'm a bit addicted."
    },
    {
      ask: "How do notifications affect you?",
      keywords: ["a notification|notification", "distract|happiness|stress"],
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
  vocab: ["screen time", "a notification", "scroll", "a feed", "followers", "post|upload", "a digital detox", "addiction", "privacy", "cyberbullying", "an algorithm", "a troll", "go offline", "fomo", "a password"],
  goodbye: "That's all from me. Thanks for the chat! Look at your results below, then download your conversation and send it to your adviser."
};
