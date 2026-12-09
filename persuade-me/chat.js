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
                "imagine"               persuasive language (Imagine…, Just think…)
                "negative question"     negative questions (Didn't you…?)
                "emphatic"              emphasis (I do love…, the very…, at all…)
                "because"               giving reasons (because…)
                "call to action"        a call to action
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
    "Hi, I'm Clara! Today we're talking about persuasion and advertising.",
    "I'll ask you seven questions. Answer with one, two or three sentences. Ready? Let's start!"
  ],
  questions: [
    {
      ask: "Sell me a product you love!",
      keywords: ["product", "a benefit|benefit|a bargain|bargain|worth it|guarantee"],
      minKeywords: 1,
      grammar: ["imagine"],
      minWords: 8,
      hint: "Persuade me: Imagine having a phone that never runs out of battery!"
    },
    {
      ask: "Ask me a negative question to persuade me.",
      keywords: ["great|amazing|useful", "wouldn't it be|don't you think|isn't it"],
      minKeywords: 1,
      grammar: ["negative question"],
      minWords: 6,
      hint: "Use a negative question: Don't you think it's amazing?"
    },
    {
      ask: "Convince me to visit your city.",
      keywords: ["visit", "city|town", "food|beautiful|people"],
      minKeywords: 1,
      grammar: ["imagine"],
      minWords: 8,
      hint: "Persuade me: Just think of the delicious food!"
    },
    {
      ask: "Use emphasis: tell me how much you really love it.",
      keywords: ["do|does|did", "love|like|work|help"],
      minKeywords: 1,
      grammar: ["emphatic"],
      minWords: 6,
      hint: "Use do / does / did for emphasis: I do love it! It really does work."
    },
    {
      ask: "What ads persuade you? Why?",
      keywords: ["an advertisement|advertisement|ad|ads|a slogan|slogan", "appeal to emotions|emotions"],
      minKeywords: 1,
      grammar: ["because"],
      minWords: 8,
      hint: "Give a reason: Funny ads persuade me because I remember them."
    },
    {
      ask: "Is it a limited offer? Tell me why I should buy now.",
      keywords: ["a limited offer|limited offer|a once-in-a-lifetime chance|once-in-a-lifetime|irresistible", "now|today"],
      minKeywords: 1,
      grammar: ["imagine"],
      minWords: 6,
      hint: "Persuade me: Don't wait! It's a limited offer!"
    },
    {
      ask: "End your pitch with a call to action.",
      keywords: ["a call to action|buy|join|visit|try", "now|today"],
      minKeywords: 1,
      grammar: ["call to action"],
      minWords: 6,
      hint: "Try: Don't wait! Join us today!"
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
  vocab: ["persuade", "convince", "an argument", "an advertisement", "a slogan", "a target audience", "a limited offer", "a benefit", "a guarantee", "appeal to emotions", "worth it", "a once-in-a-lifetime chance", "a bargain", "irresistible", "a call to action"],
  goodbye: "That's all from me. Thanks for the chat! Look at your results below, then download your conversation and send it to your adviser."
};
