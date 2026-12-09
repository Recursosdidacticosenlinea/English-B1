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
                "certainty"             degrees of certainty (bound to, may well…)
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
  bot: { name: "Leo", initials: "L", voice: "m" },
  hello: [
    "Hi, I'm Leo! Today we're talking about artificial intelligence.",
    "I'll ask you seven questions. Answer with one, two or three sentences. Ready? Let's start!"
  ],
  questions: [
    {
      ask: "Do you use artificial intelligence or chatbots in your daily life?",
      keywords: ["artificial intelligence|ai|a chatbot|chatbot", "use|daily|homework|work"],
      minKeywords: 1,
      grammar: [],
      minWords: 8
    },
    {
      ask: "How will AI change your future profession?",
      keywords: ["artificial intelligence|ai|automation", "job|profession|work"],
      minKeywords: 1,
      grammar: ["certainty"],
      minWords: 8,
      hint: "Show how sure you are: AI will definitely change my job, but it probably won't replace me."
    },
    {
      ask: "Will AI replace teachers or doctors?",
      keywords: ["replace", "teachers|doctors", "machine learning|ai"],
      minKeywords: 1,
      grammar: ["certainty"],
      minWords: 8,
      hint: "Show how sure you are: I doubt that AI will replace doctors."
    },
    {
      ask: "Are self-driving cars a good idea?",
      keywords: ["self-driving car|self-driving cars", "safe|dangerous|accident"],
      minKeywords: 1,
      grammar: ["opinion"],
      minWords: 8,
      hint: "Give your opinion: I think they're likely to be safer."
    },
    {
      ask: "What's one benefit of AI?",
      keywords: ["a benefit|benefit", "faster|help|data"],
      minKeywords: 1,
      grammar: [],
      minWords: 8
    },
    {
      ask: "What's one risk of AI?",
      keywords: ["a risk|risk", "a deepfake|deepfake|facial recognition|privacy|cheat"],
      minKeywords: 1,
      grammar: ["certainty"],
      minWords: 8,
      hint: "Show how sure you are: Deepfakes are bound to become a big problem."
    },
    {
      ask: "Is it ethical for students to use AI for homework?",
      keywords: ["ethical", "cheat", "homework|students"],
      minKeywords: 1,
      grammar: ["opinion"],
      minWords: 8,
      hint: "Give your opinion: I think it's OK to use it, but it's not ethical to cheat."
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
  vocab: ["artificial intelligence", "a chatbot", "an algorithm", "automation", "machine learning", "data", "a deepfake", "replace", "a breakthrough", "ethical", "a risk", "a benefit", "self-driving car", "facial recognition", "cheat"],
  goodbye: "That's all from me. Thanks for the chat! Look at your results below, then download your conversation and send it to your adviser."
};
