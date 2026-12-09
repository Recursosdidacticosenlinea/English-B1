/* Chatbot conversation for this unit (Speaking → "Talk with Clara").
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
                "opinion"               giving your opinion
                "because"               giving reasons (because…)
                "agree"                 agreeing and disagreeing politely
                (the full list is in assets/unit.js → CHAT_GRAMMAR)
     minWords   the shortest acceptable answer (in words)
     hint       what the bot says if the grammar is missing
     reactions  (optional) replies for this question when the answer is good
   reactions  general replies for good answers (one is chosen at random)
   vocab      unit vocabulary for the final summary ("used" / "not used yet")
   goodbye    what the bot says at the end
   After editing, change chat.js?v=N to the next number in index.html. */
window.CHAT = {
  bot: { name: "Clara", initials: "C", voice: "f" },
  hello: [
    "Hi, I'm Clara! Today we're talking about opinions.",
    "I'll ask you seven questions. Answer with one, two or three sentences. Ready? Let's start!"
  ],
  questions: [
    {
      ask: "Should homework be banned?",
      keywords: ["homework", "students|school"],
      minKeywords: 1,
      grammar: ["opinion"],
      minWords: 10,
      hint: "Give your opinion: In my view, homework should be banned because…"
    },
    {
      ask: "Give a reason and an example.",
      keywords: ["for example", "the main reason|because"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 10,
      hint: "Give a reason: The main reason is that students need free time. For example,…"
    },
    {
      ask: "Some people say social media is bad for teenagers. What do you think?",
      keywords: ["social media", "teenagers|young people"],
      minKeywords: 1,
      grammar: ["agree"],
      minWords: 8,
      hint: "Respond: I partly agree, but… / I see your point, but…"
    },
    {
      ask: "I think university should be free for everyone. Do you agree?",
      keywords: ["university", "free"],
      minKeywords: 1,
      grammar: ["agree"],
      minWords: 8,
      hint: "Respond: I totally agree. / I'm afraid I disagree."
    },
    {
      ask: "Everyone should learn English. Is that always true?",
      keywords: ["english", "that's not always true|depends"],
      minKeywords: 1,
      grammar: ["agree"],
      minWords: 8,
      hint: "Respond: That's a fair point, but…"
    },
    {
      ask: "Ask me for my opinion politely.",
      keywords: ["what do you think", "opinion"],
      minKeywords: 1,
      grammar: [],
      minWords: 3
    },
    {
      ask: "Sum up your opinion about homework.",
      keywords: ["to sum up|in my view", "homework"],
      minKeywords: 1,
      grammar: ["opinion"],
      minWords: 8,
      hint: "Give your opinion: To sum up, I think…"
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
  vocab: ["in my view", "as far as i'm concerned", "personally i think", "i totally agree", "i partly agree", "i see your point", "i'm afraid i disagree", "that's a fair point", "sorry to interrupt", "what do you think", "for example", "on the other hand", "that's not always true", "an argument", "a debate"],
  goodbye: "That's all from me. Thanks for the chat! Look at your results below, then download your conversation and send it to your adviser."
};
