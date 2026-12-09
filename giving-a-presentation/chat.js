/* Chatbot conversation for this unit (Speaking → "Talk with Omar").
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
                "signpost"              signposting (First…, Now let's move on…, To sum up…)
                "opinion"               giving your opinion
                (the full list is in assets/unit.js → CHAT_GRAMMAR)
     minWords   the shortest acceptable answer (in words)
     hint       what the bot says if the grammar is missing
     reactions  (optional) replies for this question when the answer is good
   reactions  general replies for good answers (one is chosen at random)
   vocab      unit vocabulary for the final summary ("used" / "not used yet")
   goodbye    what the bot says at the end
   After editing, change chat.js?v=N to the next number in index.html. */
window.CHAT = {
  bot: { name: "Omar", initials: "O", voice: "m" },
  hello: [
    "Hi, I'm Omar! Today we're talking about presentations.",
    "I'll ask you seven questions. Answer with one, two or three sentences. Ready? Let's start!"
  ],
  questions: [
    {
      ask: "Imagine you give a presentation. How do you start?",
      keywords: ["good morning|good afternoon", "today i'm going to talk about|talk about"],
      minKeywords: 1,
      grammar: ["signpost"],
      minWords: 8,
      hint: "Start like this: Good morning, everyone. Today I'm going to talk about…"
    },
    {
      ask: "How do you organize the main points?",
      keywords: ["first", "then|next", "finally"],
      minKeywords: 1,
      grammar: ["signpost"],
      minWords: 8,
      hint: "Signpost: First,… Then,… Finally,…"
    },
    {
      ask: "How do you move from one point to the next?",
      keywords: ["let's move on|move on|next"],
      minKeywords: 1,
      grammar: ["signpost"],
      minWords: 6,
      hint: "Signpost: Now let's move on to my second point."
    },
    {
      ask: "How do you refer to a graph or a slide?",
      keywords: ["as you can see|a graph|graph|a slide|slide|chart"],
      minKeywords: 1,
      grammar: ["signpost"],
      minWords: 6,
      hint: "Try: As you can see on this slide,…"
    },
    {
      ask: "Do you get stage fright? What helps you?",
      keywords: ["stage fright|nervous", "rehearse|eye contact|body language|breathe"],
      minKeywords: 1,
      grammar: [],
      minWords: 8
    },
    {
      ask: "What makes a presentation engaging?",
      keywords: ["engaging", "confident|eye contact|key point|audience"],
      minKeywords: 1,
      grammar: ["opinion"],
      minWords: 8,
      hint: "Give your opinion: I think eye contact makes a presentation engaging."
    },
    {
      ask: "How do you finish a presentation?",
      keywords: ["to sum up|in conclusion", "any questions|thank you"],
      minKeywords: 1,
      grammar: ["signpost"],
      minWords: 6,
      hint: "Finish like this: To sum up,… Thank you. Any questions?"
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
  vocab: ["a slide", "a graph|chart", "the audience", "a speaker", "an outline", "a handout", "eye contact", "body language", "stage fright", "rehearse", "a key point", "data", "a question-and-answer session", "confident", "engaging"],
  goodbye: "That's all from me. Thanks for the chat! Look at your results below, then download your conversation and send it to your adviser."
};
