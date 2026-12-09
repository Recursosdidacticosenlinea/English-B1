/* Chatbot conversation for this unit (Speaking → "Talk with Ben").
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
                "relative basic"        relative clauses (who, which, where, whose)
                "suggestion"            suggestions (How about…, Why don't we…, I suggest…)
                (the full list is in assets/unit.js → CHAT_GRAMMAR)
     minWords   the shortest acceptable answer (in words)
     hint       what the bot says if the grammar is missing
     reactions  (optional) replies for this question when the answer is good
   reactions  general replies for good answers (one is chosen at random)
   vocab      unit vocabulary for the final summary ("used" / "not used yet")
   goodbye    what the bot says at the end
   After editing, change chat.js?v=N to the next number in index.html. */
window.CHAT = {
  bot: { name: "Ben", initials: "B", voice: "m" },
  hello: [
    "Hi, I'm Ben! Today we're talking about volunteering and causes.",
    "I'll ask you seven questions. Answer with one, two or three sentences. Ready? Let's start!"
  ],
  questions: [
    {
      ask: "What cause do you care about?",
      keywords: ["a cause|cause", "animals|children|environment|poverty|education"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 8,
      hint: "Give a reason: I care about animals because they can't defend themselves."
    },
    {
      ask: "Is there an organization that makes a difference in your city?",
      keywords: ["a charity|charity|a nonprofit organization|nonprofit|organization", "make a difference"],
      minKeywords: 1,
      grammar: ["relative basic"],
      minWords: 8,
      hint: "Use who or which: There's an organization which helps homeless people."
    },
    {
      ask: "Have you ever volunteered? What did you do?",
      keywords: ["volunteer", "a shelter|shelter|a food bank|food bank|community service"],
      minKeywords: 1,
      grammar: [],
      minWords: 10
    },
    {
      ask: "Have you ever donated money or raised money for something?",
      keywords: ["donate|raise money|a fundraiser|fundraiser", "people in need"],
      minKeywords: 1,
      grammar: [],
      minWords: 8
    },
    {
      ask: "How could you and your classmates help?",
      keywords: ["help", "give back|take part in|a campaign|campaign"],
      minKeywords: 1,
      grammar: ["suggestion"],
      minWords: 8,
      hint: "Make a suggestion: We could organize a fundraiser."
    },
    {
      ask: "Why is volunteering rewarding?",
      keywords: ["rewarding", "make a difference|give back"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 8,
      hint: "Give a reason: It's rewarding because you make a difference."
    },
    {
      ask: "Who's a person you know who makes a difference?",
      keywords: ["make a difference", "help|volunteer"],
      minKeywords: 1,
      grammar: ["relative basic"],
      minWords: 8,
      hint: "Use who: My aunt is a nurse who volunteers every weekend."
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
  vocab: ["volunteer", "a charity", "a nonprofit organization", "donate", "raise money", "a fundraiser", "a shelter", "a food bank", "make a difference", "give back", "take part in", "a campaign", "people in need", "community service", "rewarding"],
  goodbye: "That's all from me. Thanks for the chat! Look at your results below, then download your conversation and send it to your adviser."
};
