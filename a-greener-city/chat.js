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
                "suggestion"            suggestions (How about…, Why don't we…, I suggest…)
                "agree"                 agreeing and disagreeing politely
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
  bot: { name: "Omar", initials: "O", voice: "m" },
  hello: [
    "Hi, I'm Omar! Today we're talking about a greener city.",
    "I'll ask you seven questions. Answer with one, two or three sentences. Ready? Let's start!"
  ],
  questions: [
    {
      ask: "What's a big environmental problem in your city?",
      keywords: ["air pollution|traffic congestion|litter|pollution|traffic", "city"],
      minKeywords: 1,
      grammar: [],
      minWords: 8
    },
    {
      ask: "Suggest a solution for traffic.",
      keywords: ["a bike lane|bike lane|public transport", "traffic"],
      minKeywords: 1,
      grammar: ["suggestion"],
      minWords: 6,
      hint: "Make a suggestion: How about building more bike lanes?"
    },
    {
      ask: "Suggest a solution for litter.",
      keywords: ["litter", "recycling|recycle|compost|bins"],
      minKeywords: 1,
      grammar: ["suggestion"],
      minWords: 6,
      hint: "Make a suggestion: Why don't we put more recycling bins in parks?"
    },
    {
      ask: "How can we have more green spaces?",
      keywords: ["green spaces|a rooftop garden|rooftop garden|trees|parks"],
      minKeywords: 1,
      grammar: ["suggestion"],
      minWords: 8,
      hint: "Make a suggestion: I suggest planting more trees."
    },
    {
      ask: "What do you do to reduce your carbon footprint?",
      keywords: ["a carbon footprint|carbon footprint|reduce, reuse, recycle|reduce|reuse|single-use plastic", "walk|bike"],
      minKeywords: 1,
      grammar: [],
      minWords: 8
    },
    {
      ask: "I think we should ban cars in the city center. What do you think?",
      keywords: ["pedestrian|cars|ban", "public transport"],
      minKeywords: 1,
      grammar: ["agree"],
      minWords: 8,
      hint: "Respond: That's a good idea, but… / I'm not sure about that."
    },
    {
      ask: "Why is renewable energy important?",
      keywords: ["renewable energy|sustainable", "solar|wind"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 8,
      hint: "Give a reason: It's important because it doesn't pollute."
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
  vocab: ["air pollution", "traffic congestion", "a bike lane", "public transport", "green spaces", "a rooftop garden", "recycling", "compost", "renewable energy", "a carbon footprint", "pedestrian", "litter", "sustainable", "reduce reuse, recycle", "single-use plastic"],
  goodbye: "That's all from me. Thanks for the chat! Look at your results below, then download your conversation and send it to your adviser."
};
