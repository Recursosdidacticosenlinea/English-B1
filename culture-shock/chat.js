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
                "supposed to"           customs (supposed to, allowed to, it's polite to…)
                "opinion"               giving your opinion
                "because"               giving reasons (because…)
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
  bot: { name: "Nora", initials: "N", voice: "f" },
  hello: [
    "Hi, I'm Nora! Today we're talking about customs and culture shock.",
    "I'll ask you seven questions. Answer with one, two or three sentences. Ready? Let's start!"
  ],
  questions: [
    {
      ask: "What should a visitor know about customs in Mexico?",
      keywords: ["custom", "polite|rude", "kiss on the cheek|shake hands|tip"],
      minKeywords: 1,
      grammar: ["supposed to"],
      minWords: 10,
      hint: "Use supposed to: You're supposed to kiss people on the cheek when you meet them."
    },
    {
      ask: "What is considered rude in your culture?",
      keywords: ["rude", "offend", "taboo"],
      minKeywords: 1,
      grammar: ["supposed to"],
      minWords: 8,
      hint: "Use it's considered rude: It's considered rude to arrive without saying hello."
    },
    {
      ask: "Should you tip in restaurants? How much?",
      keywords: ["tip", "restaurant|waiter", "percent|per cent"],
      minKeywords: 1,
      grammar: ["supposed to"],
      minWords: 8,
      hint: "Use supposed to: You're supposed to leave a ten percent tip."
    },
    {
      ask: "Are Mexicans punctual? What do you think?",
      keywords: ["punctual", "late", "party|meeting"],
      minKeywords: 1,
      grammar: ["opinion"],
      minWords: 8,
      hint: "Give your opinion: I think people are punctual at work, but not at parties."
    },
    {
      ask: "Have you ever had a cultural misunderstanding?",
      keywords: ["a misunderstanding|misunderstanding", "custom|culture", "embarrassed|funny"],
      minKeywords: 1,
      grammar: [],
      minWords: 10
    },
    {
      ask: "What would you find hard to adapt to in another country?",
      keywords: ["adapt", "homesick", "food|language|weather|custom"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 10,
      hint: "Give a reason: It would be hard because I'm very close to my family."
    },
    {
      ask: "What's your best advice for a foreign student in Mexico?",
      keywords: ["advice", "host|guest", "polite"],
      minKeywords: 1,
      grammar: ["advice"],
      minWords: 8,
      hint: "Give advice: You should always greet everyone when you arrive."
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
  vocab: ["a custom", "etiquette", "polite", "rude", "offend", "bow", "shake hands", "kiss on the cheek", "tip", "punctual", "a taboo", "a host|a guest", "homesick", "adapt", "a misunderstanding"],
  goodbye: "That's all from me. Thanks for the chat! Look at your results below, then download your conversation and send it to your adviser."
};
