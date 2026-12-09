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
                "because"               giving reasons (because…)
                "passive"               the passive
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
    "Hi, I'm Lucy! Today we're talking about festivals and traditions.",
    "I'll ask you seven questions. Answer with one, two or three sentences. Ready? Let's start!"
  ],
  questions: [
    {
      ask: "What's your favorite festival or celebration?",
      keywords: ["festival|celebration|day of the dead|christmas|carnival|independence day", "celebrate"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 8,
      hint: "Give a reason: My favorite is the Day of the Dead because it honors our families."
    },
    {
      ask: "When and where is it held?",
      keywords: ["be held|take place|celebrate", "november|december|september|february|year"],
      minKeywords: 1,
      grammar: ["passive"],
      minWords: 8,
      hint: "Use the passive: It is celebrated on November 2nd all over Mexico."
    },
    {
      ask: "What is done during the festival?",
      keywords: ["an altar|altar|decorations|fireworks|a parade|parade|costume|mask", "food|feast"],
      minKeywords: 1,
      grammar: ["passive"],
      minWords: 10,
      hint: "Use the passive: Altars are decorated with flowers and candles."
    },
    {
      ask: "How old is the tradition?",
      keywords: ["date back to", "years|centuries", "ancient|old"],
      minKeywords: 1,
      grammar: ["passive"],
      minWords: 8,
      hint: "Use the passive: It was started by the Aztecs."
    },
    {
      ask: "What do people eat or wear?",
      keywords: ["costume|mask", "feast|food|tamales|bread", "wear|eat"],
      minKeywords: 1,
      grammar: [],
      minWords: 8
    },
    {
      ask: "Which festival from another country would you like to see?",
      keywords: ["festival", "country", "lantern|fireworks|parade|carnival"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 8,
      hint: "Give a reason: I'd love to see the lantern festival because it looks beautiful."
    },
    {
      ask: "What do you love most about festivals?",
      keywords: ["family|friends|food|music", "celebrate", "honor"],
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
  vocab: ["a parade", "fireworks", "a costume", "a mask", "an altar", "a lantern", "decorations", "a feast", "a ritual", "a pilgrimage", "celebrate", "honor", "take place", "date back to", "be held"],
  goodbye: "That's all from me. Thanks for the chat! Look at your results below, then download your conversation and send it to your adviser."
};
