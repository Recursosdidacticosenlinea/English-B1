/* Chatbot conversation for this unit (Speaking → "Talk with Lucy").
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
                "sequence"              sequencing (first, then, once, after that)
                "past continuous"       past continuous (was …-ing)
                (the full list is in assets/unit.js → CHAT_GRAMMAR)
     minWords   the shortest acceptable answer (in words)
     hint       what the bot says if the grammar is missing
     reactions  (optional) replies for this question when the answer is good
   reactions  general replies for good answers (one is chosen at random)
   vocab      unit vocabulary for the final summary ("used" / "not used yet")
   goodbye    what the bot says at the end
   After editing, change chat.js?v=N to the next number in index.html. */
window.CHAT = {
  bot: { name: "Lucy", initials: "L", voice: "f" },
  hello: [
    "Hi, I'm Lucy! Today we're talking about technology help.",
    "I'll ask you seven questions. Answer with one, two or three sentences. Ready? Let's start!"
  ],
  questions: [
    {
      ask: "Explain to your grandmother how to turn on a laptop.",
      keywords: ["turn on", "laptop|computer|button"],
      minKeywords: 1,
      grammar: ["sequence"],
      minWords: 8,
      hint: "Give steps: First, open the laptop. Then press the button to turn it on."
    },
    {
      ask: "Now explain how to log in to an email account.",
      keywords: ["log in", "password|email|type in"],
      minKeywords: 1,
      grammar: ["sequence"],
      minWords: 8,
      hint: "Give steps: First, type in your email. Then type your password and log in."
    },
    {
      ask: "How do you back up your photos?",
      keywords: ["back up", "photos|cloud|computer"],
      minKeywords: 1,
      grammar: ["sequence"],
      minWords: 8,
      hint: "Give steps: First, plug in your phone. Then back up the photos to the cloud."
    },
    {
      ask: "What do you do when your phone freezes?",
      keywords: ["freeze|crash", "restart|shut down|turn off"],
      minKeywords: 1,
      grammar: [],
      minWords: 8
    },
    {
      ask: "Have you ever run out of battery at a bad moment?",
      keywords: ["run out of battery|run out of|battery", "phone"],
      minKeywords: 1,
      grammar: ["past continuous"],
      minWords: 8,
      hint: "Set the scene: I was taking photos when my phone ran out of battery."
    },
    {
      ask: "How do you set up a new phone?",
      keywords: ["set up", "phone|account|sign up", "app"],
      minKeywords: 1,
      grammar: ["sequence"],
      minWords: 8,
      hint: "Give steps: First, turn it on. Once you've signed in, you can…"
    },
    {
      ask: "What tech problem do your family members ask you for help with?",
      keywords: ["help", "zoom in|scroll down|unplug|plug in|sign up|log out|turn off|restart|password"],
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
  vocab: ["turn on|off", "log in|log out", "set up", "back up", "plug in", "unplug", "sign up", "shut down", "restart", "zoom in|out", "scroll down|up", "type in", "freeze", "crash", "run out of"],
  goodbye: "That's all from me. Thanks for the chat! Look at your results below, then download your conversation and send it to your adviser."
};
