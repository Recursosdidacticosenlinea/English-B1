/* Chatbot conversation for this unit (Speaking → "Talk with Nora").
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
                "past continuous"       past continuous (was …-ing)
                "present perfect cont"  present perfect continuous (I've been …-ing)
                "present perfect"       present perfect (I have done…)
                "because"               giving reasons (because…)
                "third conditional"     third conditional (If I had…, I would have…)
                "plan"                  a plan (going to / will / trying to)
                (the full list is in assets/unit.js → CHAT_GRAMMAR)
     minWords   the shortest acceptable answer (in words)
     hint       what the bot says if the grammar is missing
     reactions  (optional) replies for this question when the answer is good
   reactions  general replies for good answers (one is chosen at random)
   vocab      unit vocabulary for the final summary ("used" / "not used yet")
   goodbye    what the bot says at the end
   After editing, change chat.js?v=N to the next number in index.html. */
window.CHAT = {
  bot: { name: "Nora", initials: "N", voice: "f" },
  hello: [
    "Hi, I'm Nora! Today we're talking about your B1 journey.",
    "I'll ask you seven questions. Answer with one, two or three sentences. Ready? Let's start!"
  ],
  questions: [
    {
      ask: "Think back to when you started B1. How did you feel?",
      keywords: ["when i started|started", "nervous|confident|scared|excited"],
      minKeywords: 1,
      grammar: ["past continuous"],
      minWords: 10,
      hint: "Set the scene: When I started, I was feeling a bit nervous."
    },
    {
      ask: "How long have you been studying English?",
      keywords: ["english", "years|months"],
      minKeywords: 1,
      grammar: ["present perfect cont"],
      minWords: 8,
      hint: "Use have been + -ing: I've been studying English for four years."
    },
    {
      ask: "What's your biggest achievement in English?",
      keywords: ["an achievement|achievement", "progress", "fluency|accuracy|confidence"],
      minKeywords: 1,
      grammar: ["present perfect"],
      minWords: 8,
      hint: "Use the present perfect: I've become more confident when I speak."
    },
    {
      ask: "Which unit was the most useful for you?",
      keywords: ["unit", "useful", "grammar|vocabulary|speaking|writing"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 8,
      hint: "Give a reason: The most useful unit was… because…"
    },
    {
      ask: "Is there anything you would have done differently?",
      keywords: ["differently", "regret"],
      minKeywords: 1,
      grammar: ["third conditional"],
      minWords: 8,
      hint: "Use the third conditional: If I had practiced more, I would have improved faster."
    },
    {
      ask: "What's an area you want to improve?",
      keywords: ["an area to improve|improve", "a learning strategy|strategy|practice"],
      minKeywords: 1,
      grammar: ["plan"],
      minWords: 8,
      hint: "Tell me your plan: I'm going to practice speaking every day."
    },
    {
      ask: "What are your plans for the future?",
      keywords: ["next|future", "b2|continue|keep it up"],
      minKeywords: 1,
      grammar: ["plan"],
      minWords: 8,
      hint: "Tell me your plan: Next, I'm going to start B2."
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
  vocab: ["progress", "an achievement", "a challenge", "a strength", "an area to improve", "a learning strategy", "self-assessment", "fluency", "accuracy", "confidence", "an independent user", "keep it up", "step out of my comfort zone", "make the most of", "look back on"],
  goodbye: "That's all from me. Thanks for the chat! Look at your results below, then download your conversation and send it to your adviser."
};
