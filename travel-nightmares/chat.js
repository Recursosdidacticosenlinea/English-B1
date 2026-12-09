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
                "polite request"        polite requests (Would you mind…?, Could you possibly…?)
                "so such"               so… that / such a… that
                "advice"                giving advice (should, had better, If I were you…)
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
    "Hi, I'm Ben! Today we're talking about travel problems.",
    "I'll ask you seven questions. Answer with one, two or three sentences. Ready? Let's start!"
  ],
  questions: [
    {
      ask: "Have you ever had a problem when traveling?",
      keywords: ["delayed|canceled|cancelled|lost luggage|overbooked|food poisoning|jet lag|stranded", "flight|bus|hotel"],
      minKeywords: 1,
      grammar: [],
      minWords: 10
    },
    {
      ask: "Explain the problem politely to the airline.",
      keywords: ["excuse me|could you", "a refund|compensation|another flight|help"],
      minKeywords: 1,
      grammar: ["polite request"],
      minWords: 8,
      hint: "Be polite: Excuse me, could you please help me? I'm afraid my flight is canceled."
    },
    {
      ask: "Tell a friend how bad it was. Use so… that.",
      keywords: ["so", "that", "tired|angry|long|hot|bad"],
      minKeywords: 1,
      grammar: ["so such"],
      minWords: 8,
      hint: "Use so… that: The flight was so late that I missed my connection."
    },
    {
      ask: "Now use such… that.",
      keywords: ["such", "that", "terrible|long|awful|bad"],
      minKeywords: 1,
      grammar: ["so such"],
      minWords: 8,
      hint: "Use such… that: It was such a terrible hotel that we left the next day."
    },
    {
      ask: "Did you get a refund or compensation?",
      keywords: ["a refund|refund", "compensation", "a complaint|complaint"],
      minKeywords: 1,
      grammar: [],
      minWords: 8
    },
    {
      ask: "What advice would you give to travelers?",
      keywords: ["travel insurance", "pickpocket", "bag|passport|careful"],
      minKeywords: 1,
      grammar: ["advice"],
      minWords: 8,
      hint: "Give advice: You should always buy travel insurance."
    },
    {
      ask: "What's the worst rip-off you've experienced?",
      keywords: ["rip-off", "expensive|price|taxi|souvenir"],
      minKeywords: 1,
      grammar: ["so such"],
      minWords: 8,
      hint: "Use so or such: The taxi was so expensive that I couldn't believe it."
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
  vocab: ["delayed", "canceled", "miss a connection", "lost luggage", "overbooked", "food poisoning", "jet lag", "pickpocket", "rip-off", "a refund", "compensation", "a complaint", "the embassy", "travel insurance", "stranded"],
  goodbye: "That's all from me. Thanks for the chat! Look at your results below, then download your conversation and send it to your adviser."
};
