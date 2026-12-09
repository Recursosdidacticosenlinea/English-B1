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
                "plan"                  a plan (going to / will / trying to)
                "indirect question"     indirect questions (Could you tell me…?)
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
    "Hi, I'm Mia! Today we're talking about job interviews.",
    "I'll ask you seven questions. Answer with one, two or three sentences. Ready? Let's start!"
  ],
  questions: [
    {
      ask: "Tell me about yourself.",
      keywords: ["study|studying|graduate", "experience", "skills"],
      minKeywords: 1,
      grammar: [],
      minWords: 12
    },
    {
      ask: "What is your biggest strength?",
      keywords: ["strength", "a team player|a fast learner|solve problems|meet deadlines|work under pressure"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 8,
      hint: "Give a reason: My biggest strength is that I'm a fast learner because I…"
    },
    {
      ask: "And what is one weakness?",
      keywords: ["weakness", "but|however", "improve|working on"],
      minKeywords: 1,
      grammar: [],
      minWords: 10
    },
    {
      ask: "Tell me about an achievement you're proud of.",
      keywords: ["achievement", "proud", "win|finish|pass|organize"],
      minKeywords: 1,
      grammar: [],
      minWords: 10
    },
    {
      ask: "Where do you see yourself in five years?",
      keywords: ["in five years", "career|job|manager|business"],
      minKeywords: 1,
      grammar: ["plan"],
      minWords: 8,
      hint: "Tell me your plan: In five years, I'm going to have my own business."
    },
    {
      ask: "Can you work under pressure? Give an example.",
      keywords: ["work under pressure|under pressure", "deadline", "for example|once"],
      minKeywords: 1,
      grammar: [],
      minWords: 10
    },
    {
      ask: "Now ask me an indirect question about the job.",
      keywords: ["salary|benefits|training|schedule|hours|vacation"],
      minKeywords: 1,
      grammar: ["indirect question"],
      minWords: 6,
      hint: "Ask indirectly: Could you tell me what the salary is?"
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
  vocab: ["strength", "weakness", "skills", "qualifications", "experience", "achievement", "a team player", "a fast learner", "work under pressure", "meet deadlines", "solve problems", "take responsibility", "salary", "benefits", "training"],
  goodbye: "That's all from me. Thanks for the chat! Look at your results below, then download your conversation and send it to your adviser."
};
