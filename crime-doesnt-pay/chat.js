/* Chatbot conversation for this unit (Speaking → "Talk with Raj").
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
                "past modal"            past modals (must have, should have…)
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
  bot: { name: "Raj", initials: "R", voice: "m" },
  hello: [
    "Hi, I'm Raj! Today we're talking about crime and mysteries.",
    "I'll ask you seven questions. Answer with one, two or three sentences. Ready? Let's start!"
  ],
  questions: [
    {
      ask: "Someone stole a painting from a museum. Who might have done it?",
      keywords: ["a thief|thief|a suspect|suspect", "steal", "museum|painting"],
      minKeywords: 1,
      grammar: ["past modal"],
      minWords: 8,
      hint: "Speculate: The guard might have stolen it."
    },
    {
      ask: "The guard has an alibi. What does that mean?",
      keywords: ["an alibi|alibi", "couldn't have|can't have", "guard"],
      minKeywords: 1,
      grammar: ["past modal"],
      minWords: 8,
      hint: "Use can't have: The guard can't have done it because he has an alibi."
    },
    {
      ask: "There are fingerprints on the window. What must have happened?",
      keywords: ["fingerprints", "window", "evidence|a clue|clue"],
      minKeywords: 1,
      grammar: ["past modal"],
      minWords: 8,
      hint: "Use must have: The thief must have come in through the window."
    },
    {
      ask: "What evidence would a detective look for?",
      keywords: ["evidence|a clue|clue|fingerprints|a security camera|security camera", "detective"],
      minKeywords: 1,
      grammar: [],
      minWords: 8
    },
    {
      ask: "Has your home or a friend's home ever had a break-in?",
      keywords: ["a break-in|break-in|steal|thief", "home|house|car"],
      minKeywords: 1,
      grammar: [],
      minWords: 8
    },
    {
      ask: "What's a good motive for stealing a painting?",
      keywords: ["a motive|motive", "money|revenge|love"],
      minKeywords: 1,
      grammar: [],
      minWords: 8
    },
    {
      ask: "Do you like detective stories? Why?",
      keywords: ["a detective|detective", "solve a case|solve", "mystery"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 8,
      hint: "Give a reason: I love them because I like to solve the case."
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
  vocab: ["a thief", "steal", "a break-in", "a suspect", "a witness", "evidence", "a clue", "fingerprints", "an alibi", "a detective", "arrest", "guilty|innocent", "a security camera", "solve a case", "a motive"],
  goodbye: "That's all from me. Thanks for the chat! Look at your results below, then download your conversation and send it to your adviser."
};
