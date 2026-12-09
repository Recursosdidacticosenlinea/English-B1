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
                "zero conditional"      zero conditional (If you heat ice, it melts)
                "first conditional"     first conditional (If it rains, I'll…)
                "second conditional"    second conditional (If I were…, I would…)
                "third conditional"     third conditional (If I had…, I would have…)
                "suggestion"            suggestions (How about…, Why don't we…, I suggest…)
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
  bot: { name: "Ben", initials: "B", voice: "m" },
  hello: [
    "Hi, I'm Ben! Today we're talking about global issues.",
    "I'll ask you seven questions. Answer with one, two or three sentences. Ready? Let's start!"
  ],
  questions: [
    {
      ask: "What global issue do you care about most?",
      keywords: ["water shortage|drought|poverty|inequality|migration|deforestation|global warming|human rights", "care"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 8,
      hint: "Give a reason: I care about water shortage because it affects my city."
    },
    {
      ask: "Tell me a fact about that issue.",
      keywords: ["fact", "water|trees|temperature|people"],
      minKeywords: 1,
      grammar: ["zero conditional"],
      minWords: 8,
      hint: "Use the zero conditional: If you cut down forests, it doesn't rain as much."
    },
    {
      ask: "What will happen if nothing changes?",
      keywords: ["nothing changes|change", "will"],
      minKeywords: 1,
      grammar: ["first conditional"],
      minWords: 8,
      hint: "Use the first conditional: If we don't act, there will be more droughts."
    },
    {
      ask: "What would you do if you were a world leader?",
      keywords: ["a world leader|world leader|president", "do"],
      minKeywords: 1,
      grammar: ["second conditional"],
      minWords: 8,
      hint: "Use If I were: If I were a world leader, I'd invest in clean water."
    },
    {
      ask: "What would have been different if people had acted earlier?",
      keywords: ["earlier", "different"],
      minKeywords: 1,
      grammar: ["third conditional"],
      minWords: 8,
      hint: "Use the third conditional: If people had acted earlier, the forests wouldn't have disappeared."
    },
    {
      ask: "How can young people raise awareness?",
      keywords: ["raise awareness|take action", "social media|campaign|school"],
      minKeywords: 1,
      grammar: ["suggestion"],
      minWords: 8,
      hint: "Make a suggestion: We could start a campaign at school."
    },
    {
      ask: "What does it mean to be a global citizen?",
      keywords: ["a global citizen|global citizen", "cooperation|human rights|sustainable development"],
      minKeywords: 1,
      grammar: ["opinion"],
      minWords: 8,
      hint: "Give your opinion: I think a global citizen is someone who cares about everyone."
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
  vocab: ["water shortage", "drought", "poverty", "inequality", "migration", "a refugee", "deforestation", "global warming", "human rights", "a world leader", "take action", "raise awareness", "a global citizen", "sustainable development", "cooperation"],
  goodbye: "That's all from me. Thanks for the chat! Look at your results below, then download your conversation and send it to your adviser."
};
