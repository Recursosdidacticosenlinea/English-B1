/* Chatbot conversation for this unit (Speaking → "Talk with Leo").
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
                "deduction"             deduction (must be, might be, can't be)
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
  bot: { name: "Leo", initials: "L", voice: "m" },
  hello: [
    "Hi, I'm Leo! Today we're talking about stress and mental health.",
    "I'll ask you seven questions. Answer with one, two or three sentences. Ready? Let's start!"
  ],
  questions: [
    {
      ask: "My neighbor's lights have been off for three days. What do you think?",
      keywords: ["neighbor|neighbour", "vacation|trip|away|sick"],
      minKeywords: 1,
      grammar: ["deduction"],
      minWords: 8,
      hint: "Speculate: They must be on vacation. / They might be sick."
    },
    {
      ask: "My classmate is smiling all the time this week. Why?",
      keywords: ["smile|smiling|happy", "in love|news|good"],
      minKeywords: 1,
      grammar: ["deduction"],
      minWords: 8,
      hint: "Speculate: She must be in love! / She might have good news."
    },
    {
      ask: "My friend hasn't posted online for a month. Why?",
      keywords: ["post|social media|online", "digital detox|busy|sad"],
      minKeywords: 1,
      grammar: ["deduction"],
      minWords: 8,
      hint: "Speculate: He might be on a digital detox. He can't be sick for a month!"
    },
    {
      ask: "What makes you feel under pressure?",
      keywords: ["under pressure|overwhelmed", "exams|work|deadlines|money"],
      minKeywords: 1,
      grammar: [],
      minWords: 8
    },
    {
      ask: "How do you unwind after a long day?",
      keywords: ["unwind|relax", "take a break|breathing exercises|mindfulness|music|walk"],
      minKeywords: 1,
      grammar: [],
      minWords: 8
    },
    {
      ask: "Why is self-care important?",
      keywords: ["self-care|self care", "burnout|anxiety|stress"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 8,
      hint: "Give a reason: It's important because we can get burnout."
    },
    {
      ask: "What would you say to a friend who feels overwhelmed?",
      keywords: ["overwhelmed", "support|a counselor|counselor|talk", "set boundaries"],
      minKeywords: 1,
      grammar: ["advice"],
      minWords: 8,
      hint: "Give advice: You should talk to a counselor."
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
  vocab: ["overwhelmed", "under pressure", "burnout", "anxiety", "insomnia", "mood swings", "cope with", "unwind", "take a break", "breathing exercises", "mindfulness", "support", "a counselor", "self-care", "set boundaries"],
  goodbye: "That's all from me. Thanks for the chat! Look at your results below, then download your conversation and send it to your adviser."
};
