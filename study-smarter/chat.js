/* Chatbot conversation for this unit (Speaking → "Talk with Clara").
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
                "past obligation"       past obligation and permission (had to, were allowed to…)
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
  bot: { name: "Clara", initials: "C", voice: "f" },
  hello: [
    "Hi, I'm Clara! Today we're talking about study habits.",
    "I'll ask you seven questions. Answer with one, two or three sentences. Ready? Let's start!"
  ],
  questions: [
    {
      ask: "What rules did you have to follow in high school?",
      keywords: ["high school|school", "uniform|phone|rules", "teacher"],
      minKeywords: 1,
      grammar: ["past obligation"],
      minWords: 8,
      hint: "Use had to: In high school, we had to wear a uniform."
    },
    {
      ask: "What weren't you allowed to do?",
      keywords: ["phone|leave|chew gum|run", "class|school"],
      minKeywords: 1,
      grammar: ["past obligation"],
      minWords: 8,
      hint: "Use weren't allowed to: We weren't allowed to use our phones in class."
    },
    {
      ask: "How do you study now? What's your best technique?",
      keywords: ["take notes|flashcards|a mind map|mind map|review|study group", "technique"],
      minKeywords: 1,
      grammar: [],
      minWords: 8
    },
    {
      ask: "Do you ever cram the night before an exam?",
      keywords: ["cram", "exam", "night"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 8,
      hint: "Give a reason: I never cram because I forget everything."
    },
    {
      ask: "Have you ever fallen behind in a class? How did you catch up?",
      keywords: ["fall behind", "catch up", "class|assignment|homework"],
      minKeywords: 1,
      grammar: [],
      minWords: 10
    },
    {
      ask: "Do you procrastinate? What helps you focus?",
      keywords: ["procrastinate", "focus", "phone|music|break|deadline"],
      minKeywords: 1,
      grammar: [],
      minWords: 8
    },
    {
      ask: "Which do you prefer, school then or your studies now?",
      keywords: ["prefer", "freedom|rules|now|then"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 10,
      hint: "Give a reason: I prefer now because I have more freedom."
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
  vocab: ["revise|review", "memorize", "take notes", "cram", "fall behind", "catch up", "a deadline", "an assignment", "a grade", "pass|fail", "a mind map", "flashcards", "procrastinate", "focus", "a study group"],
  goodbye: "That's all from me. Thanks for the chat! Look at your results below, then download your conversation and send it to your adviser."
};
