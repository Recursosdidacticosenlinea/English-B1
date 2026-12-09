/* Chatbot conversation for this unit (Speaking → "Talk with Tom").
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
                "passive reporting"     passive reporting (It is believed that…)
                "time linker"           time linkers (as soon as, by the time, while…)
                "past continuous"       past continuous (was …-ing)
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
  bot: { name: "Tom", initials: "T", voice: "m" },
  hello: [
    "Hi, I'm Tom! Today we're talking about legends and mysteries.",
    "I'll ask you seven questions. Answer with one, two or three sentences. Ready? Let's start!"
  ],
  questions: [
    {
      ask: "Do you know a legend from your town or country?",
      keywords: ["legend", "ghost|spirit", "town|city|country"],
      minKeywords: 1,
      grammar: [],
      minWords: 8
    },
    {
      ask: "Tell me what people say about it.",
      keywords: ["it is said that|people say|they say", "ghost|spirit|curse"],
      minKeywords: 1,
      grammar: ["passive reporting"],
      minWords: 8,
      hint: "Use It is said that: It is said that a woman cries by the river at night."
    },
    {
      ask: "What happened in the legend? Use while or as soon as.",
      keywords: ["while|as soon as", "appear|disappear|scream"],
      minKeywords: 1,
      grammar: ["time linker"],
      minWords: 10,
      hint: "Use a time linker: As soon as the clock struck twelve, the ghost appeared."
    },
    {
      ask: "Do you know a haunted place?",
      keywords: ["haunted", "house|building|hospital|school|alley", "ghost"],
      minKeywords: 1,
      grammar: [],
      minWords: 8
    },
    {
      ask: "Have you ever felt scared to death? When?",
      keywords: ["scared to death|terrified|scared", "night|dark"],
      minKeywords: 1,
      grammar: ["past continuous"],
      minWords: 10,
      hint: "Set the scene: I was walking down an alley when I heard a scream."
    },
    {
      ask: "Do you believe in ghosts? Why or why not?",
      keywords: ["ghost", "believe", "rumor|witness|mysterious"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 8,
      hint: "Give a reason: I don't believe in ghosts because there's no proof."
    },
    {
      ask: "How does the legend end?",
      keywords: ["eventually|in the end|at last", "disappear|never"],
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
  vocab: ["a legend", "a ghost", "haunted", "a curse", "a witness", "a rumor", "mysterious", "disappear", "appear", "scream", "spirit", "be scared to death", "the full moon", "an alley", "it is said that"],
  goodbye: "That's all from me. Thanks for the chat! Look at your results below, then download your conversation and send it to your adviser."
};
