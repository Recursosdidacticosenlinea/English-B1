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
                "used to"               used to
                "would"                 would for past habits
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
  bot: { name: "Ben", initials: "B", voice: "m" },
  hello: [
    "Hi, I'm Ben! Today we're talking about life then and now.",
    "I'll ask you seven questions. Answer with one, two or three sentences. Ready? Let's start!"
  ],
  questions: [
    {
      ask: "What did you use to do as a child that you don't do anymore?",
      keywords: ["child|kid|little", "any more|anymore|no longer"],
      minKeywords: 1,
      grammar: ["used to"],
      minWords: 8,
      hint: "Use used to: I used to play in the street, but I don't any more."
    },
    {
      ask: "What would your family do on weekends when you were young?",
      keywords: ["weekend|sunday|saturday", "family|grandparents|parents"],
      minKeywords: 1,
      grammar: ["would"],
      minWords: 8,
      hint: "Use would: Every Sunday, we would visit my grandparents."
    },
    {
      ask: "How did people communicate before mobile phones?",
      keywords: ["landline", "letter", "phone|call|write"],
      minKeywords: 1,
      grammar: ["used to"],
      minWords: 8,
      hint: "Use used to: People used to write letters and call from a landline."
    },
    {
      ask: "Tell me something you didn't use to like, but now you do.",
      keywords: ["didn't use to|never used to", "now|nowadays", "like|enjoy"],
      minKeywords: 1,
      grammar: ["used to"],
      minWords: 8,
      hint: "Use didn't use to: I didn't use to like vegetables, but now I love them."
    },
    {
      ask: "Ask an older person you know: how was their town different back then?",
      keywords: ["back then|in those days", "town square|corner shop|dirt road", "different"],
      minKeywords: 1,
      grammar: ["used to"],
      minWords: 10,
      hint: "Use used to: In those days, my grandmother's town used to have dirt roads."
    },
    {
      ask: "What do you still do now that you did as a child?",
      keywords: ["still", "child|kid", "play|watch|eat|visit"],
      minKeywords: 1,
      grammar: [],
      minWords: 8
    },
    {
      ask: "Was life simpler in the past? Why or why not?",
      keywords: ["simpler", "convenient", "old-fashioned", "nowadays|back then|in those days"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 10,
      hint: "Give a reason: Life was simpler back then because people had fewer things."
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
  vocab: ["landline", "letter", "typewriter", "record player", "cassette", "film camera", "town square", "corner shop", "dirt road", "nowadays", "back then", "in those days", "convenient", "old-fashioned", "simpler"],
  goodbye: "That's all from me. Thanks for the chat! Look at your results below, then download your conversation and send it to your adviser."
};
