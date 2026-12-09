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
                "plan"                  a plan (going to / will / trying to)
                "because"               giving reasons (because…)
                "will"                  will for typical behavior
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
    "Hi, I'm Mia! Today we're talking about big decisions.",
    "I'll ask you seven questions. Answer with one, two or three sentences. Ready? Let's start!"
  ],
  questions: [
    {
      ask: "What's a big decision you have to make soon?",
      keywords: ["decide|decision|a dilemma|dilemma", "whether|job|study|move"],
      minKeywords: 1,
      grammar: [],
      minWords: 10
    },
    {
      ask: "What are the pros and cons?",
      keywords: ["pros and cons|pros|cons", "an option|option"],
      minKeywords: 1,
      grammar: [],
      minWords: 10
    },
    {
      ask: "What are you going to do to decide?",
      keywords: ["going to", "weigh up|sleep on it|talk to|ask"],
      minKeywords: 1,
      grammar: ["plan"],
      minWords: 8,
      hint: "Tell me your plan: I'm going to talk to my parents and sleep on it."
    },
    {
      ask: "Do you have any arrangements related to this decision?",
      keywords: ["meeting|seeing|talking|visiting", "next week|tomorrow|friday|monday"],
      minKeywords: 1,
      grammar: [],
      minWords: 6
    },
    {
      ask: "Do you trust your gut feeling?",
      keywords: ["a gut feeling|gut feeling", "trust", "make up your mind|make up my mind"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 8,
      hint: "Give a reason: I trust my gut feeling because it's usually right."
    },
    {
      ask: "Have you ever regretted a decision?",
      keywords: ["regret", "change your mind|change my mind|decision"],
      minKeywords: 1,
      grammar: [],
      minWords: 8
    },
    {
      ask: "So, what will you probably do?",
      keywords: ["go for it|probably|i think", "i'll"],
      minKeywords: 1,
      grammar: ["will"],
      minWords: 6,
      hint: "Decide now with will: I think I'll go for it!"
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
  vocab: ["pros and cons", "an option", "a dilemma", "weigh up", "make up your mind", "change your mind", "a gut feeling", "a risk", "the cost of living", "commit to", "hesitate", "regret", "go for it", "sleep on it", "a turning point"],
  goodbye: "That's all from me. Thanks for the chat! Look at your results below, then download your conversation and send it to your adviser."
};
