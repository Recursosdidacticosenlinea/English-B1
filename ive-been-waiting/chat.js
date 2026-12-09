/* Chatbot conversation for this unit (Speaking → "Talk with Lucy").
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
                "present perfect cont"  present perfect continuous (I've been …-ing)
                "for since"             for / since
                "present perfect"       present perfect (I have done…)
                (the full list is in assets/unit.js → CHAT_GRAMMAR)
     minWords   the shortest acceptable answer (in words)
     hint       what the bot says if the grammar is missing
     reactions  (optional) replies for this question when the answer is good
   reactions  general replies for good answers (one is chosen at random)
   vocab      unit vocabulary for the final summary ("used" / "not used yet")
   goodbye    what the bot says at the end
   After editing, change chat.js?v=N to the next number in index.html. */
window.CHAT = {
  bot: { name: "Lucy", initials: "L", voice: "f" },
  hello: [
    "Hi, I'm Lucy! Today we're talking about the present perfect continuous.",
    "I'll ask you seven questions. Answer with one, two or three sentences. Ready? Let's start!"
  ],
  questions: [
    {
      ask: "What have you been doing lately?",
      keywords: ["lately|recently", "study|work|practice|train|watch"],
      minKeywords: 1,
      grammar: ["present perfect cont"],
      minWords: 8,
      hint: "Use have been + -ing: Lately, I've been studying for my exams."
    },
    {
      ask: "How long have you been studying English?",
      keywords: ["english", "years|months", "since|for"],
      minKeywords: 1,
      grammar: ["for since"],
      minWords: 8,
      hint: "Use for or since: I've been studying English for three years."
    },
    {
      ask: "Are you saving up for something? How long have you been saving?",
      keywords: ["save up", "money", "buy|trip|car|phone|laptop"],
      minKeywords: 1,
      grammar: ["present perfect cont"],
      minWords: 8,
      hint: "Use have been + -ing: I've been saving up for a trip since January."
    },
    {
      ask: "Have you ever waited for ages in a line or queue? Where?",
      keywords: ["wait for ages|queue|line up|wait", "bank|doctor|concert|airport"],
      minKeywords: 1,
      grammar: [],
      minWords: 8
    },
    {
      ask: "You look tired. What have you been doing?",
      keywords: ["worn out|tired|out of breath|sweaty", "all day|non-stop"],
      minKeywords: 1,
      grammar: ["present perfect cont"],
      minWords: 8,
      hint: "Use have been + -ing: I've been working non-stop all day."
    },
    {
      ask: "What have you achieved so far this year?",
      keywords: ["so far", "already", "achieve|finish|pass|learn"],
      minKeywords: 1,
      grammar: ["present perfect"],
      minWords: 8,
      hint: "Use the present perfect: So far, I've passed two exams."
    },
    {
      ask: "What hobby or project have you been working on recently?",
      keywords: ["work on", "hobby|project|series|sport|instrument", "recently|lately"],
      minKeywords: 1,
      grammar: ["present perfect cont"],
      minWords: 8,
      hint: "Use have been + -ing: I've been working on a new painting."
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
  vocab: ["wait for ages", "queue|line up", "practice", "train", "save up", "look for", "work on", "rain", "sweaty", "out of breath", "worn out", "lately", "recently", "all day", "non-stop"],
  goodbye: "That's all from me. Thanks for the chat! Look at your results below, then download your conversation and send it to your adviser."
};
