/* Chatbot conversation for this unit (Speaking → "Talk with Mia").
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
                "purpose"               purpose (to…, in order to, so that…)
                (the full list is in assets/unit.js → CHAT_GRAMMAR)
     minWords   the shortest acceptable answer (in words)
     hint       what the bot says if the grammar is missing
     reactions  (optional) replies for this question when the answer is good
   reactions  general replies for good answers (one is chosen at random)
   vocab      unit vocabulary for the final summary ("used" / "not used yet")
   goodbye    what the bot says at the end
   After editing, change chat.js?v=N to the next number in index.html. */
window.CHAT = {
  bot: { name: "Mia", initials: "M", voice: "f" },
  hello: [
    "Hi, I'm Mia! Today we're talking about sleep.",
    "I'll ask you seven questions. Answer with one, two or three sentences. Ready? Let's start!"
  ],
  questions: [
    {
      ask: "Are you a night owl or an early bird?",
      keywords: ["a night owl|night owl|an early bird|early bird", "bed|sleep"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 8,
      hint: "Give a reason: I'm a night owl because I feel more creative at night."
    },
    {
      ask: "Describe your sleep routine.",
      keywords: ["go to bed|fall asleep", "usually", "night"],
      minKeywords: 1,
      grammar: [],
      minWords: 8
    },
    {
      ask: "Do you stay up late? Why?",
      keywords: ["stay up late", "series|study|phone|work"],
      minKeywords: 1,
      grammar: ["purpose"],
      minWords: 8,
      hint: "Explain the purpose: I stay up late to finish my homework."
    },
    {
      ask: "Do you ever have nightmares or insomnia?",
      keywords: ["a nightmare|nightmare|insomnia", "toss and turn|wide awake"],
      minKeywords: 1,
      grammar: [],
      minWords: 8
    },
    {
      ask: "What do you do in order to sleep better?",
      keywords: ["in order to|so that|to", "sleep better|fall asleep", "phone|tea|read"],
      minKeywords: 1,
      grammar: ["purpose"],
      minWords: 8,
      hint: "Explain the purpose: I turn off my phone in order to sleep better."
    },
    {
      ask: "Do you take naps? Why or why not?",
      keywords: ["a nap|nap", "afternoon", "tired|yawn"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 8,
      hint: "Give a reason: I take a nap because I get up very early."
    },
    {
      ask: "Are you a light sleeper or a heavy sleeper?",
      keywords: ["a light sleeper|light sleeper|a heavy sleeper|heavy sleeper", "snore|noise"],
      minKeywords: 1,
      grammar: [],
      minWords: 8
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
  vocab: ["fall asleep", "stay up late", "oversleep", "a nap", "yawn", "snore", "a nightmare", "insomnia", "a light sleeper", "a heavy sleeper", "body clock", "sleep deprivation", "toss and turn", "wide awake", "an early bird|a night owl"],
  goodbye: "That's all from me. Thanks for the chat! Look at your results below, then download your conversation and send it to your adviser."
};
