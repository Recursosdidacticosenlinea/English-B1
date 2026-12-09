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
                "polite request"        polite requests (Would you mind…?, Could you possibly…?)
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
  bot: { name: "Sam", initials: "S", voice: "m" },
  hello: [
    "Hi, I'm Sam! Today we're talking about complaints.",
    "I'll ask you seven questions. Answer with one, two or three sentences. Ready? Let's start!"
  ],
  questions: [
    {
      ask: "Call customer service: your new headphones are faulty.",
      keywords: ["faulty|damaged", "headphones", "customer service"],
      minKeywords: 1,
      grammar: ["polite request"],
      minWords: 8,
      hint: "Be polite: Hello, I'm calling about my order. I'm afraid the headphones are faulty."
    },
    {
      ask: "What do you want them to do?",
      keywords: ["a refund|refund|an exchange|exchange|a replacement|replacement"],
      minKeywords: 1,
      grammar: ["polite request"],
      minWords: 6,
      hint: "Ask politely: I'd like a refund, please. / Could you possibly send a replacement?"
    },
    {
      ask: "They ask for your order number and receipt. Respond.",
      keywords: ["an order number|order number|a receipt|receipt", "yes|here"],
      minKeywords: 1,
      grammar: [],
      minWords: 5
    },
    {
      ask: "The product is out of stock. Ask politely for another solution.",
      keywords: ["out of stock", "another|different|refund|wait"],
      minKeywords: 1,
      grammar: ["polite request"],
      minWords: 6,
      hint: "Ask politely: Would you mind sending me a different model?"
    },
    {
      ask: "Explain how the problem has affected you.",
      keywords: ["an inconvenience|inconvenience", "unacceptable|disappointed", "work|trip|time"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 8,
      hint: "Give a reason: It's an inconvenience because I need them for work."
    },
    {
      ask: "Have you ever made a complaint in a store or restaurant?",
      keywords: ["make a complaint|complaint", "store|restaurant|hotel"],
      minKeywords: 1,
      grammar: [],
      minWords: 10
    },
    {
      ask: "Was the customer service good? What happened in the end?",
      keywords: ["customer service", "compensation|refund|apologize", "in the end"],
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
  vocab: ["make a complaint", "faulty", "damaged", "a refund", "an exchange", "a replacement", "a receipt", "a warranty|guarantee", "an order number", "out of stock", "an inconvenience", "compensation", "unacceptable", "disappointed", "customer service"],
  goodbye: "That's all from me. Thanks for the chat! Look at your results below, then download your conversation and send it to your adviser."
};
