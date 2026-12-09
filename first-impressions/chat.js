/* Chatbot conversation for this unit (Speaking → "Talk with Leo").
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
                "relative basic"        relative clauses (who, which, where, whose)
                (the full list is in assets/unit.js → CHAT_GRAMMAR)
     minWords   the shortest acceptable answer (in words)
     hint       what the bot says if the grammar is missing
     reactions  (optional) replies for this question when the answer is good
   reactions  general replies for good answers (one is chosen at random)
   vocab      unit vocabulary for the final summary ("used" / "not used yet")
   goodbye    what the bot says at the end
   After editing, change chat.js?v=N to the next number in index.html. */
window.CHAT = {
  bot: { name: "Leo", initials: "L", voice: "m" },
  hello: [
    "Hi, I'm Leo! Today we're talking about first impressions and personality.",
    "I'll ask you seven questions. Answer with one, two or three sentences. Ready? Let's start!"
  ],
  questions: [
    {
      ask: "How would you describe your personality in two or three words?",
      keywords: ["outgoing|shy|reliable|easygoing|hard-working|generous|ambitious|sensitive|thoughtful|moody|stubborn|trustworthy", "personality"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 8,
      hint: "Tell me why: I'm outgoing because I love meeting new people."
    },
    {
      ask: "Think of a friend. What was your first impression of them?",
      keywords: ["seem", "first impression", "shy|outgoing|arrogant|bossy|friendly|serious|funny"],
      minKeywords: 1,
      grammar: ["past continuous"],
      minWords: 10,
      hint: "Set the scene: When I first met her, we were waiting for a class and she seemed shy."
    },
    {
      ask: "What is that friend really like? Give an example.",
      keywords: ["for example|for instance", "reliable|generous|thoughtful|easygoing|trustworthy|hard-working|funny|kind", "actually"],
      minKeywords: 1,
      grammar: [],
      minWords: 10
    },
    {
      ask: "Who is the most hard-working person you know?",
      keywords: ["hard-working", "ambitious", "work|study|job"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 8,
      hint: "Tell me why: My mother is the most hard-working person I know because she never stops."
    },
    {
      ask: "What are you thinking about these days? And what do you think of your city?",
      keywords: ["think", "city|town", "beautiful|busy|noisy|big|small|nice"],
      minKeywords: 1,
      grammar: [],
      minWords: 10
    },
    {
      ask: "Which personality trait annoys you the most in other people?",
      keywords: ["bossy|selfish|arrogant|stubborn|moody", "annoy|annoying", "people"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 8,
      hint: "Tell me why: Selfish people annoy me because they never share."
    },
    {
      ask: "What do you admire most about someone you know well?",
      keywords: ["admire", "generous|thoughtful|reliable|trustworthy|ambitious|kind", "because"],
      minKeywords: 1,
      grammar: ["relative basic"],
      minWords: 10,
      hint: "Use who: I admire my grandfather, who is very generous and kind."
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
  vocab: ["outgoing", "shy", "reliable", "easygoing", "hard-working", "bossy", "stubborn", "generous", "selfish", "ambitious", "sensitive", "arrogant", "thoughtful", "moody", "trustworthy"],
  goodbye: "That's all from me. Thanks for the chat! Look at your results below, then download your conversation and send it to your adviser."
};
