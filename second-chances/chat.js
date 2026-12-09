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
                "because"               giving reasons (because…)
                "third conditional"     third conditional (If I had…, I would have…)
                "past continuous"       past continuous (was …-ing)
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
    "Hi, I'm Nora! Today we're talking about life decisions.",
    "I'll ask you seven questions. Answer with one, two or three sentences. Ready? Let's start!"
  ],
  questions: [
    {
      ask: "Tell me about an important decision you made.",
      keywords: ["a decision|decision", "decide", "study|move|job|university"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 10,
      hint: "Give a reason: I decided to study nursing because I like helping people."
    },
    {
      ask: "What would have happened if you had made a different choice?",
      keywords: ["different", "choice|decision"],
      minKeywords: 1,
      grammar: ["third conditional"],
      minWords: 10,
      hint: "Use the third conditional: If I hadn't studied nursing, I would have studied law."
    },
    {
      ask: "Tell me about a lucky coincidence in your life.",
      keywords: ["a coincidence|coincidence|by chance|luck", "meet|find"],
      minKeywords: 1,
      grammar: [],
      minWords: 10
    },
    {
      ask: "Have you ever missed a chance or opportunity?",
      keywords: ["miss a chance|an opportunity|opportunity", "regret"],
      minKeywords: 1,
      grammar: ["third conditional"],
      minWords: 10,
      hint: "Use the third conditional: If I had applied, I might have got the job."
    },
    {
      ask: "Have you ever had a lucky escape?",
      keywords: ["a lucky escape|lucky escape|a narrow escape|narrow escape", "accident|almost"],
      minKeywords: 1,
      grammar: ["past continuous"],
      minWords: 10,
      hint: "Set the scene: I was crossing the street when a car almost hit me."
    },
    {
      ask: "Have you ever changed your mind about something big?",
      keywords: ["change your mind|change my mind", "decision|plan"],
      minKeywords: 1,
      grammar: [],
      minWords: 8
    },
    {
      ask: "What moment was a turning point for you?",
      keywords: ["a turning point|turning point|life-changing", "moment"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 10,
      hint: "Give a reason: Moving to Puebla was a turning point because I became independent."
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
  vocab: ["by chance", "a coincidence", "luck", "fate", "a turning point", "a decision", "an opportunity", "take a risk", "miss a chance", "a regret", "a lucky escape", "a narrow escape", "change your mind", "be in the right place at the right time", "life-changing"],
  goodbye: "That's all from me. Thanks for the chat! Look at your results below, then download your conversation and send it to your adviser."
};
