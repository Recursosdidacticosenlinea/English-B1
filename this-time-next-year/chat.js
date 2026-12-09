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
                "future cont"           future continuous (I'll be working…)
                "future perfect"        future perfect (I'll have finished…)
                "plan"                  a plan (going to / will / trying to)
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
    "Hi, I'm Lucy! Today we're talking about future plans and goals.",
    "I'll ask you seven questions. Answer with one, two or three sentences. Ready? Let's start!"
  ],
  questions: [
    {
      ask: "What will you be doing this time next year?",
      keywords: ["next year", "study|work|live|travel"],
      minKeywords: 1,
      grammar: ["future cont"],
      minWords: 8,
      hint: "Use will be + -ing: This time next year, I'll be working in a hospital."
    },
    {
      ask: "What will you have achieved by then?",
      keywords: ["by then", "graduate|finish|achieve|save"],
      minKeywords: 1,
      grammar: ["future perfect"],
      minWords: 8,
      hint: "Use will have + participle: By then, I'll have graduated."
    },
    {
      ask: "What's one short-term goal you have?",
      keywords: ["in the short term", "a goal|goal", "achieve"],
      minKeywords: 1,
      grammar: ["plan"],
      minWords: 8,
      hint: "Tell me your plan: In the short term, I'm going to improve my English."
    },
    {
      ask: "Where will you be living in five years?",
      keywords: ["in five years", "live|city|country|abroad"],
      minKeywords: 1,
      grammar: ["future cont"],
      minWords: 8,
      hint: "Use will be + -ing: In five years, I'll be living abroad."
    },
    {
      ask: "Do you want to settle down or start a family one day?",
      keywords: ["settle down|start a family", "one day|future"],
      minKeywords: 1,
      grammar: [],
      minWords: 8
    },
    {
      ask: "What won't you have done yet in five years?",
      keywords: ["yet", "won't", "buy|travel|finish|marry"],
      minKeywords: 1,
      grammar: ["future perfect"],
      minWords: 8,
      hint: "Use won't have: I won't have bought a house yet."
    },
    {
      ask: "What's your five-year plan?",
      keywords: ["a five-year plan|five-year plan|in the long term", "set up a business|get promoted|move abroad|become fluent"],
      minKeywords: 1,
      grammar: ["plan"],
      minWords: 10,
      hint: "Tell me your plan: I'm going to become fluent in English and get promoted."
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
  vocab: ["graduate", "a goal", "achieve", "a milestone", "settle down", "get promoted", "start a family", "move abroad", "pay off a loan", "set up a business", "become fluent", "in the long term", "in the short term", "by then", "a five-year plan"],
  goodbye: "That's all from me. Thanks for the chat! Look at your results below, then download your conversation and send it to your adviser."
};
