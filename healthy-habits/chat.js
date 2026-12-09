/* Chatbot conversation for this unit (Speaking → "Talk with Ana").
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
                "few little"            quantifiers (a few, a little, hardly any…)
                "because"               giving reasons (because…)
                "plan"                  a plan (going to / will / trying to)
                "verb to"               verb + to (want to, hope to, plan to…)
                (the full list is in assets/unit.js → CHAT_GRAMMAR)
     minWords   the shortest acceptable answer (in words)
     hint       what the bot says if the grammar is missing
     reactions  (optional) replies for this question when the answer is good
   reactions  general replies for good answers (one is chosen at random)
   vocab      unit vocabulary for the final summary ("used" / "not used yet")
   goodbye    what the bot says at the end
   After editing, change chat.js?v=N to the next number in index.html. */
window.CHAT = {
  bot: { name: "Ana", initials: "A", voice: "f" },
  hello: [
    "Hi, I'm Ana! Today we're talking about healthy habits.",
    "I'll ask you seven questions. Answer with one, two or three sentences. Ready? Let's start!"
  ],
  questions: [
    {
      ask: "Do you have a balanced diet? What do you eat?",
      keywords: ["a balanced diet|balanced diet", "protein|fiber|vegetables|fruit|processed food"],
      minKeywords: 1,
      grammar: [],
      minWords: 8
    },
    {
      ask: "How much water and sugar do you have every day?",
      keywords: ["water|hydrated", "sugar"],
      minKeywords: 1,
      grammar: ["few little"],
      minWords: 8,
      hint: "Use a quantifier: I drink a little water and too much sugar."
    },
    {
      ask: "Do you ever skip meals? Why?",
      keywords: ["skip a meal|skip breakfast|skip lunch|skip", "time|busy"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 8,
      hint: "Give a reason: I skip breakfast because I'm always in a hurry."
    },
    {
      ask: "How often do you work out?",
      keywords: ["work out|exercise|stretch|gym|run", "week"],
      minKeywords: 1,
      grammar: [],
      minWords: 8
    },
    {
      ask: "What do you eat as a snack?",
      keywords: ["a snack|snack", "chips|fruit|nuts|cookies"],
      minKeywords: 1,
      grammar: ["few little"],
      minWords: 6,
      hint: "Use a quantifier: I eat a few nuts and a little fruit."
    },
    {
      ask: "What should you cut down on?",
      keywords: ["cut down on", "sugar|coffee|processed food|soda"],
      minKeywords: 1,
      grammar: ["plan"],
      minWords: 8,
      hint: "Tell me your plan: I'm going to cut down on soda."
    },
    {
      ask: "What three changes would you like to make to your lifestyle?",
      keywords: ["energy levels|energy", "sleep|exercise|diet|water"],
      minKeywords: 1,
      grammar: ["verb to"],
      minWords: 10,
      hint: "Use would like to: I'd like to sleep more and drink more water."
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
  vocab: ["nutrients", "protein", "fiber", "sugar", "processed food", "a balanced diet", "a portion", "hydrated", "skip a meal", "a snack", "work out", "stretch", "sedentary", "energy levels", "cut down on"],
  goodbye: "That's all from me. Thanks for the chat! Look at your results below, then download your conversation and send it to your adviser."
};
