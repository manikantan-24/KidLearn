// Akshara Hindi Language Content — letters, numbers, vocabulary, phrases, quiz
// All strings use double quotes to avoid apostrophe syntax errors.

export const META = {
  name: "Hindi",
  nativeName: "हिन्दी",
  icon: "ह",
  color1: "#388E3C",
  color2: "#1B5E20",
  greeting: "नमस्ते",
  greetingMeaning: "Hello / Greetings",
  vowelGroupName: "स्वर (Svar)",
  consonantGroupName: "व्यंजन (Vyañjan)",
  numbersGroupName: "संख्याएँ (Sankhyaen)",
  langCode: "hi-IN"
};

// ─── VOWELS (13) ────────────────────────────────────────────────────────────
// Each entry: letter, roman (pronunciation key), example word (native + English)
export const VOWELS = [
  { letter: "अ", roman: "a",   word: "अम्मा",   wordMeaning: "Mother" },
  { letter: "आ", roman: "aa",  word: "आम",      wordMeaning: "Mango" },
  { letter: "इ", roman: "i",   word: "इमली",    wordMeaning: "Tamarind" },
  { letter: "ई", roman: "ee",  word: "ईख",      wordMeaning: "Sugarcane" },
  { letter: "उ", roman: "u",   word: "उल्लू",   wordMeaning: "Owl" },
  { letter: "ऊ", roman: "oo",  word: "ऊंट",     wordMeaning: "Camel" },
  { letter: "ए", roman: "e",   word: "एक",      wordMeaning: "One" },
  { letter: "ऐ", roman: "ai",  word: "ऐनक",     wordMeaning: "Spectacles" },
  { letter: "ओ", roman: "o",   word: "ओस",      wordMeaning: "Dew" },
  { letter: "औ", roman: "au",  word: "औजार",    wordMeaning: "Tool" },
  { letter: "ऋ", roman: "ri",  word: "ऋषि",     wordMeaning: "Sage" },
  { letter: "अं", roman: "am", word: "अंगूर",   wordMeaning: "Grapes" },
  { letter: "अः", roman: "aha",word: "अः",      wordMeaning: "Exclamation" }
];

// ─── CONSONANTS (33) ─────────────────────────────────────────────────────────
export const CONSONANTS = [
  { letter: "क",  roman: "ka",     word: "कमल",     wordMeaning: "Lotus" },
  { letter: "ख",  roman: "kha",    word: "खरगोश",   wordMeaning: "Rabbit" },
  { letter: "ग",  roman: "ga",     word: "गाय",      wordMeaning: "Cow" },
  { letter: "घ",  roman: "gha",    word: "घर",       wordMeaning: "House" },
  { letter: "ङ",  roman: "nga",    word: "ङ",        wordMeaning: "Nga" },
  { letter: "च",  roman: "cha",    word: "चाँद",     wordMeaning: "Moon" },
  { letter: "छ",  roman: "chha",   word: "छाता",     wordMeaning: "Umbrella" },
  { letter: "ज",  roman: "ja",     word: "जंगल",     wordMeaning: "Forest" },
  { letter: "झ",  roman: "jha",    word: "झरना",     wordMeaning: "Waterfall" },
  { letter: "ञ",  roman: "nya",    word: "ञ",        wordMeaning: "Nya" },
  { letter: "ट",  roman: "ta",     word: "टमाटर",    wordMeaning: "Tomato" },
  { letter: "ठ",  roman: "tha",    word: "ठंड",      wordMeaning: "Cold" },
  { letter: "ड",  roman: "da",     word: "डमरू",     wordMeaning: "Drum" },
  { letter: "ढ",  roman: "dha",    word: "ढोल",      wordMeaning: "Drum" },
  { letter: "ण",  roman: "na_r",   word: "बाण",      wordMeaning: "Arrow" },
  { letter: "त",  roman: "tha_d",  word: "तितली",    wordMeaning: "Butterfly" },
  { letter: "थ",  roman: "thha",   word: "थाली",     wordMeaning: "Plate" },
  { letter: "द",  roman: "da_d",   word: "दीपक",     wordMeaning: "Lamp" },
  { letter: "ध",  roman: "dha_d",  word: "धनुष",     wordMeaning: "Bow" },
  { letter: "न",  roman: "na",     word: "नाक",      wordMeaning: "Nose" },
  { letter: "प",  roman: "pa",     word: "पक्षी",    wordMeaning: "Bird" },
  { letter: "फ",  roman: "pha",    word: "फूल",      wordMeaning: "Flower" },
  { letter: "ब",  roman: "ba",     word: "बकरी",     wordMeaning: "Goat" },
  { letter: "भ",  roman: "bha",    word: "भालू",     wordMeaning: "Bear" },
  { letter: "म",  roman: "ma",     word: "मछली",     wordMeaning: "Fish" },
  { letter: "य",  roman: "ya",     word: "यान",      wordMeaning: "Vehicle" },
  { letter: "र",  roman: "ra",     word: "राजा",     wordMeaning: "King" },
  { letter: "ल",  roman: "la",     word: "लता",      wordMeaning: "Creeper" },
  { letter: "व",  roman: "va",     word: "वन",       wordMeaning: "Forest" },
  { letter: "श",  roman: "sha",    word: "शेर",      wordMeaning: "Lion" },
  { letter: "ष",  roman: "sha_r",  word: "षट्कोण",  wordMeaning: "Hexagon" },
  { letter: "स",  roman: "sa",     word: "सेब",      wordMeaning: "Apple" },
  { letter: "ह",  roman: "ha",     word: "हाथी",     wordMeaning: "Elephant" }
];

// ─── NUMBERS 1-20 ─────────────────────────────────────────────────────────────
export const NUMBERS = [
  { n: 1,  word: "एक",        roman: "ek" },
  { n: 2,  word: "दो",        roman: "do" },
  { n: 3,  word: "तीन",       roman: "teen" },
  { n: 4,  word: "चार",       roman: "chaar" },
  { n: 5,  word: "पाँच",      roman: "paanch" },
  { n: 6,  word: "छह",        roman: "chhe" },
  { n: 7,  word: "सात",       roman: "saat" },
  { n: 8,  word: "आठ",        roman: "aath" },
  { n: 9,  word: "नौ",        roman: "nau" },
  { n: 10, word: "दस",        roman: "das" },
  { n: 11, word: "ग्यारह",    roman: "gyaarah" },
  { n: 12, word: "बारह",      roman: "baarah" },
  { n: 13, word: "तेरह",      roman: "terah" },
  { n: 14, word: "चौदह",      roman: "chaudah" },
  { n: 15, word: "पंद्रह",    roman: "pandrah" },
  { n: 16, word: "सोलह",      roman: "solah" },
  { n: 17, word: "सत्रह",     roman: "satrah" },
  { n: 18, word: "अट्ठारह",   roman: "atthaarah" },
  { n: 19, word: "उन्नीस",    roman: "unnees" },
  { n: 20, word: "बीस",       roman: "bees" }
];

// ─── VOCABULARY ───────────────────────────────────────────────────────────────
export const VOCAB = [
  { id: "animals", name: "Animals", nativeName: "जानवर", emoji: "🦁",
    words: [
      { native: "कुत्ता",  roman: "kutta",     english: "Dog",         emoji: "🐕", level: 1 },
      { native: "बिल्ली", roman: "billi",     english: "Cat",         emoji: "🐈", level: 1 },
      { native: "गाय",    roman: "gaay",      english: "Cow",         emoji: "🐄", level: 1 },
      { native: "हाथी",   roman: "haathi",    english: "Elephant",    emoji: "🐘", level: 1 },
      { native: "बाघ",    roman: "baagh",     english: "Tiger",       emoji: "🐅", level: 2 },
      { native: "शेर",    roman: "sher",      english: "Lion",        emoji: "🦁", level: 2 },
      { native: "बंदर",   roman: "bandar",    english: "Monkey",      emoji: "🐒", level: 2 },
      { native: "चिड़िया", roman: "chidiya",  english: "Bird",        emoji: "🐦", level: 2 },
      { native: "मछली",   roman: "machhli",   english: "Fish",        emoji: "🐟", level: 2 },
      { native: "घोड़ा",  roman: "ghoda",     english: "Horse",       emoji: "🐴", level: 2 },
      { native: "खरगोश",  roman: "khargosh",  english: "Rabbit",      emoji: "🐇", level: 3 },
      { native: "तोता",   roman: "tota",      english: "Parrot",      emoji: "🦜", level: 3 }
    ]
  },
  { id: "colors", name: "Colors", nativeName: "रंग", emoji: "🎨",
    words: [
      { native: "लाल",    roman: "laal",      english: "Red",         emoji: "🔴", level: 2 },
      { native: "नीला",   roman: "neela",     english: "Blue",        emoji: "🔵", level: 2 },
      { native: "पीला",   roman: "peela",     english: "Yellow",      emoji: "🟡", level: 2 },
      { native: "हरा",    roman: "hara",      english: "Green",       emoji: "🟢", level: 2 },
      { native: "सफेद",   roman: "safed",     english: "White",       emoji: "⚪", level: 2 },
      { native: "काला",   roman: "kaala",     english: "Black",       emoji: "⚫", level: 2 },
      { native: "नारंगी", roman: "narangi",   english: "Orange",      emoji: "🟠", level: 3 },
      { native: "गुलाबी", roman: "gulaabi",   english: "Pink",        emoji: "🩷", level: 3 },
      { native: "बैंगनी", roman: "baingani",  english: "Purple",      emoji: "🟣", level: 3 }
    ]
  },
  { id: "fruits", name: "Fruits", nativeName: "फल", emoji: "🍎",
    words: [
      { native: "आम",     roman: "aam",       english: "Mango",       emoji: "🥭", level: 2 },
      { native: "केला",   roman: "kela",      english: "Banana",      emoji: "🍌", level: 2 },
      { native: "सेब",    roman: "seb",       english: "Apple",       emoji: "🍎", level: 2 },
      { native: "संतरा",  roman: "santra",    english: "Orange",      emoji: "🍊", level: 2 },
      { native: "अंगूर",  roman: "angoor",    english: "Grapes",      emoji: "🍇", level: 3 },
      { native: "नारियल", roman: "naariyal",  english: "Coconut",     emoji: "🥥", level: 3 },
      { native: "अनानास", roman: "anaanas",   english: "Pineapple",   emoji: "🍍", level: 3 },
      { native: "तरबूज",  roman: "tarbooj",   english: "Watermelon",  emoji: "🍉", level: 3 }
    ]
  },
  { id: "vegetables", name: "Vegetables", nativeName: "सब्जियाँ", emoji: "🥦",
    words: [
      { native: "टमाटर",  roman: "tamaatar",  english: "Tomato",      emoji: "🍅", level: 3 },
      { native: "आलू",    roman: "aaloo",     english: "Potato",      emoji: "🥔", level: 3 },
      { native: "प्याज",  roman: "pyaaj",     english: "Onion",       emoji: "🧅", level: 3 },
      { native: "गाजर",   roman: "gaajar",    english: "Carrot",      emoji: "🥕", level: 3 },
      { native: "बैंगन",  roman: "baigan",    english: "Brinjal",     emoji: "🍆", level: 3 },
      { native: "कद्दू",  roman: "kaddoo",    english: "Pumpkin",     emoji: "🎃", level: 4 },
      { native: "पालक",   roman: "paalak",    english: "Spinach",     emoji: "🥬", level: 4 }
    ]
  },
  { id: "family", name: "Family", nativeName: "परिवार", emoji: "👨‍👩‍👧",
    words: [
      { native: "माँ",    roman: "maa",       english: "Mother",      emoji: "👩", level: 1 },
      { native: "पापा",   roman: "papa",      english: "Father",      emoji: "👨", level: 1 },
      { native: "बहन",    roman: "bahan",     english: "Sister",      emoji: "👧", level: 1 },
      { native: "भाई",    roman: "bhai",      english: "Brother",     emoji: "👦", level: 1 },
      { native: "दादा",   roman: "daada",     english: "Grandfather", emoji: "👴", level: 2 },
      { native: "दादी",   roman: "daadi",     english: "Grandmother", emoji: "👵", level: 2 },
      { native: "बेटा",   roman: "beta",      english: "Son",         emoji: "👦", level: 3 },
      { native: "बेटी",   roman: "beti",      english: "Daughter",    emoji: "👧", level: 3 }
    ]
  },
  { id: "body", name: "Body Parts", nativeName: "शरीर के अंग", emoji: "🫀",
    words: [
      { native: "सिर",    roman: "sir",       english: "Head",        emoji: "🗣️", level: 2 },
      { native: "आँख",    roman: "aankh",     english: "Eye",         emoji: "👁️", level: 2 },
      { native: "कान",    roman: "kaan",      english: "Ear",         emoji: "👂", level: 2 },
      { native: "नाक",    roman: "naak",      english: "Nose",        emoji: "👃", level: 2 },
      { native: "मुँह",   roman: "munh",      english: "Mouth",       emoji: "👄", level: 2 },
      { native: "हाथ",    roman: "haath",     english: "Hand",        emoji: "✋", level: 2 },
      { native: "पैर",    roman: "pair",      english: "Leg",         emoji: "🦵", level: 3 },
      { native: "पेट",    roman: "pet",       english: "Stomach",     emoji: "🫄", level: 3 },
      { native: "बाल",    roman: "baal",      english: "Hair",        emoji: "💇", level: 3 },
      { native: "दाँत",   roman: "daant",     english: "Teeth",       emoji: "🦷", level: 3 }
    ]
  },
  { id: "greetings_vocab", name: "Common Words", nativeName: "सामान्य शब्द", emoji: "💬",
    words: [
      { native: "नमस्ते",  roman: "namaste",    english: "Hello",       emoji: "🙏", level: 1 },
      { native: "धन्यवाद", roman: "dhanyavaad", english: "Thanks",      emoji: "😊", level: 1 },
      { native: "हाँ",     roman: "haan",       english: "Yes",         emoji: "✅", level: 1 },
      { native: "नहीं",    roman: "nahin",      english: "No",          emoji: "❌", level: 1 },
      { native: "कृपया",   roman: "kripaya",    english: "Please",      emoji: "🙏", level: 2 },
      { native: "माफ़ करें", roman: "maaf karen", english: "Sorry",     emoji: "😔", level: 2 },
      { native: "पानी",    roman: "paani",      english: "Water",       emoji: "💧", level: 2 },
      { native: "खाना",    roman: "khaana",     english: "Food",        emoji: "🍽️", level: 2 },
      { native: "विद्यालय", roman: "vidyaalay", english: "School",      emoji: "🏫", level: 3 },
      { native: "घर",      roman: "ghar",       english: "Home",        emoji: "🏠", level: 3 }
    ]
  }
];

// ─── PHRASES (15) ─────────────────────────────────────────────────────────────
export const PHRASES = [
  { native: "नमस्ते",              roman: "Namaste",                  english: "Hello / Greetings" },
  { native: "सुप्रभात",            roman: "Suprabhat",                english: "Good Morning" },
  { native: "शुभ रात्रि",          roman: "Shubh Ratri",              english: "Good Night" },
  { native: "धन्यवाद",             roman: "Dhanyavaad",               english: "Thank you" },
  { native: "मेरा नाम ... है",     roman: "Mera naam ... hai",        english: "My name is ..." },
  { native: "आप कैसे हैं?",        roman: "Aap kaise hain?",          english: "How are you?" },
  { native: "मैं ठीक हूँ",         roman: "Main theek hoon",          english: "I am fine" },
  { native: "मुझे भूख लगी है",     roman: "Mujhe bhookh lagi hai",    english: "I am hungry" },
  { native: "मुझे पानी चाहिए",     roman: "Mujhe paani chahiye",      english: "I want water" },
  { native: "कृपया",               roman: "Kripaya",                  english: "Please" },
  { native: "माफ़ करें",           roman: "Maaf karein",              english: "Sorry" },
  { native: "यह क्या है?",         roman: "Yeh kya hai?",             english: "What is this?" },
  { native: "मुझे मदद चाहिए",      roman: "Mujhe madad chahiye",      english: "I need help" },
  { native: "चलो",                 roman: "Chalo",                    english: "Let us go" },
  { native: "बहुत अच्छा",          roman: "Bahut achha",              english: "Very good" }
];

// ─── QUIZ (72 questions, ~18 per level) ──────────────────────────────────────
// Types:
//   "letter"  → "Which letter says '[roman]'?" — answer is native letter
//   "meaning" → "What does [native] mean?"     — answer is English meaning
//   "translate"→ "How do you say '[english]' in Hindi?" — answer is native word
//   "number"  → "What is the number [n] in Hindi?" — answer is native number word
export const QUIZ = [

  // ── LEVEL 1 (18 questions) — vowels, numbers 1-5, animals, family ──────────
  {
    level: 1,
    type: "letter",
    q: "Which letter says 'a'?",
    a: "अ",
    choices: ["अ", "आ", "इ", "उ"]
  },
  {
    level: 1,
    type: "letter",
    q: "Which letter says 'aa'?",
    a: "आ",
    choices: ["अ", "आ", "ए", "ओ"]
  },
  {
    level: 1,
    type: "letter",
    q: "Which letter says 'i'?",
    a: "इ",
    choices: ["ई", "इ", "उ", "ऊ"]
  },
  {
    level: 1,
    type: "letter",
    q: "Which letter says 'ee'?",
    a: "ई",
    choices: ["इ", "ई", "ए", "ऐ"]
  },
  {
    level: 1,
    type: "letter",
    q: "Which letter says 'u'?",
    a: "उ",
    choices: ["अ", "ऊ", "उ", "ओ"]
  },
  {
    level: 1,
    type: "meaning",
    q: "What does अम्मा mean?",
    a: "Mother",
    choices: ["Mother", "Father", "Sister", "Grandmother"]
  },
  {
    level: 1,
    type: "meaning",
    q: "What does आम mean?",
    a: "Mango",
    choices: ["Banana", "Mango", "Apple", "Grapes"]
  },
  {
    level: 1,
    type: "translate",
    q: "How do you say 'Mother' in Hindi?",
    a: "माँ",
    choices: ["दादी", "माँ", "पापा", "बहन"]
  },
  {
    level: 1,
    type: "translate",
    q: "How do you say 'Father' in Hindi?",
    a: "पापा",
    choices: ["दादा", "भाई", "पापा", "बेटा"]
  },
  {
    level: 1,
    type: "translate",
    q: "How do you say 'Dog' in Hindi?",
    a: "कुत्ता",
    choices: ["बिल्ली", "कुत्ता", "गाय", "बंदर"]
  },
  {
    level: 1,
    type: "translate",
    q: "How do you say 'Cat' in Hindi?",
    a: "बिल्ली",
    choices: ["कुत्ता", "घोड़ा", "बिल्ली", "तोता"]
  },
  {
    level: 1,
    type: "translate",
    q: "How do you say 'Cow' in Hindi?",
    a: "गाय",
    choices: ["बकरी", "गाय", "हाथी", "बाघ"]
  },
  {
    level: 1,
    type: "number",
    q: "What is the number 1 in Hindi?",
    a: "एक",
    choices: ["दो", "तीन", "एक", "चार"]
  },
  {
    level: 1,
    type: "number",
    q: "What is the number 2 in Hindi?",
    a: "दो",
    choices: ["एक", "दो", "तीन", "चार"]
  },
  {
    level: 1,
    type: "number",
    q: "What is the number 3 in Hindi?",
    a: "तीन",
    choices: ["दो", "चार", "तीन", "पाँच"]
  },
  {
    level: 1,
    type: "number",
    q: "What is the number 4 in Hindi?",
    a: "चार",
    choices: ["तीन", "चार", "पाँच", "छह"]
  },
  {
    level: 1,
    type: "number",
    q: "What is the number 5 in Hindi?",
    a: "पाँच",
    choices: ["एक", "तीन", "पाँच", "सात"]
  },
  {
    level: 1,
    type: "meaning",
    q: "What does उल्लू mean?",
    a: "Owl",
    choices: ["Camel", "Owl", "Rabbit", "Parrot"]
  },

  // ── LEVEL 2 (18 questions) — first 10 consonants, numbers 6-10, colors, fruits
  {
    level: 2,
    type: "letter",
    q: "Which letter says 'ka'?",
    a: "क",
    choices: ["ख", "ग", "क", "घ"]
  },
  {
    level: 2,
    type: "letter",
    q: "Which letter says 'kha'?",
    a: "ख",
    choices: ["क", "ख", "ग", "घ"]
  },
  {
    level: 2,
    type: "letter",
    q: "Which letter says 'ga'?",
    a: "ग",
    choices: ["क", "ख", "ग", "ज"]
  },
  {
    level: 2,
    type: "letter",
    q: "Which letter says 'cha'?",
    a: "च",
    choices: ["छ", "च", "ज", "झ"]
  },
  {
    level: 2,
    type: "letter",
    q: "Which letter says 'ja'?",
    a: "ज",
    choices: ["झ", "च", "ज", "ञ"]
  },
  {
    level: 2,
    type: "meaning",
    q: "What does कमल mean?",
    a: "Lotus",
    choices: ["Flower", "Lotus", "Rose", "Tree"]
  },
  {
    level: 2,
    type: "meaning",
    q: "What does खरगोश mean?",
    a: "Rabbit",
    choices: ["Cat", "Rabbit", "Goat", "Horse"]
  },
  {
    level: 2,
    type: "translate",
    q: "How do you say 'Red' in Hindi?",
    a: "लाल",
    choices: ["नीला", "पीला", "लाल", "हरा"]
  },
  {
    level: 2,
    type: "translate",
    q: "How do you say 'Blue' in Hindi?",
    a: "नीला",
    choices: ["लाल", "नीला", "काला", "सफेद"]
  },
  {
    level: 2,
    type: "translate",
    q: "How do you say 'Yellow' in Hindi?",
    a: "पीला",
    choices: ["हरा", "पीला", "नारंगी", "गुलाबी"]
  },
  {
    level: 2,
    type: "translate",
    q: "How do you say 'Mango' in Hindi?",
    a: "आम",
    choices: ["केला", "सेब", "आम", "संतरा"]
  },
  {
    level: 2,
    type: "translate",
    q: "How do you say 'Banana' in Hindi?",
    a: "केला",
    choices: ["आम", "केला", "अंगूर", "नारियल"]
  },
  {
    level: 2,
    type: "number",
    q: "What is the number 6 in Hindi?",
    a: "छह",
    choices: ["सात", "छह", "आठ", "नौ"]
  },
  {
    level: 2,
    type: "number",
    q: "What is the number 7 in Hindi?",
    a: "सात",
    choices: ["छह", "सात", "आठ", "दस"]
  },
  {
    level: 2,
    type: "number",
    q: "What is the number 8 in Hindi?",
    a: "आठ",
    choices: ["सात", "नौ", "आठ", "दस"]
  },
  {
    level: 2,
    type: "number",
    q: "What is the number 9 in Hindi?",
    a: "नौ",
    choices: ["आठ", "नौ", "दस", "छह"]
  },
  {
    level: 2,
    type: "number",
    q: "What is the number 10 in Hindi?",
    a: "दस",
    choices: ["नौ", "दस", "ग्यारह", "बारह"]
  },
  {
    level: 2,
    type: "meaning",
    q: "What does गाय mean?",
    a: "Cow",
    choices: ["Goat", "Cow", "Horse", "Elephant"]
  },

  // ── LEVEL 3 (18 questions) — next consonants, numbers 11-20, vegetables, body
  {
    level: 3,
    type: "letter",
    q: "Which letter says 'ta'?",
    a: "ट",
    choices: ["त", "ट", "ठ", "ड"]
  },
  {
    level: 3,
    type: "letter",
    q: "Which letter says 'pa'?",
    a: "प",
    choices: ["ब", "भ", "प", "फ"]
  },
  {
    level: 3,
    type: "letter",
    q: "Which letter says 'na'?",
    a: "न",
    choices: ["ण", "न", "म", "य"]
  },
  {
    level: 3,
    type: "letter",
    q: "Which letter says 'ma'?",
    a: "म",
    choices: ["न", "प", "म", "ब"]
  },
  {
    level: 3,
    type: "meaning",
    q: "What does टमाटर mean?",
    a: "Tomato",
    choices: ["Potato", "Tomato", "Carrot", "Onion"]
  },
  {
    level: 3,
    type: "meaning",
    q: "What does आलू mean?",
    a: "Potato",
    choices: ["Onion", "Potato", "Pumpkin", "Spinach"]
  },
  {
    level: 3,
    type: "translate",
    q: "How do you say 'Head' in Hindi?",
    a: "सिर",
    choices: ["हाथ", "सिर", "कान", "पैर"]
  },
  {
    level: 3,
    type: "translate",
    q: "How do you say 'Eye' in Hindi?",
    a: "आँख",
    choices: ["नाक", "आँख", "मुँह", "कान"]
  },
  {
    level: 3,
    type: "translate",
    q: "How do you say 'Nose' in Hindi?",
    a: "नाक",
    choices: ["कान", "नाक", "बाल", "दाँत"]
  },
  {
    level: 3,
    type: "translate",
    q: "How do you say 'Hand' in Hindi?",
    a: "हाथ",
    choices: ["पैर", "पेट", "हाथ", "सिर"]
  },
  {
    level: 3,
    type: "translate",
    q: "How do you say 'Spinach' in Hindi?",
    a: "पालक",
    choices: ["कद्दू", "बैंगन", "गाजर", "पालक"]
  },
  {
    level: 3,
    type: "number",
    q: "What is the number 11 in Hindi?",
    a: "ग्यारह",
    choices: ["बारह", "ग्यारह", "तेरह", "चौदह"]
  },
  {
    level: 3,
    type: "number",
    q: "What is the number 12 in Hindi?",
    a: "बारह",
    choices: ["ग्यारह", "बारह", "तेरह", "सोलह"]
  },
  {
    level: 3,
    type: "number",
    q: "What is the number 15 in Hindi?",
    a: "पंद्रह",
    choices: ["चौदह", "सोलह", "पंद्रह", "सत्रह"]
  },
  {
    level: 3,
    type: "number",
    q: "What is the number 18 in Hindi?",
    a: "अट्ठारह",
    choices: ["सत्रह", "उन्नीस", "अट्ठारह", "बीस"]
  },
  {
    level: 3,
    type: "number",
    q: "What is the number 20 in Hindi?",
    a: "बीस",
    choices: ["उन्नीस", "बीस", "ग्यारह", "दस"]
  },
  {
    level: 3,
    type: "letter",
    q: "Which letter says 'ra'?",
    a: "र",
    choices: ["ल", "र", "व", "य"]
  },
  {
    level: 3,
    type: "meaning",
    q: "What does तितली mean?",
    a: "Butterfly",
    choices: ["Bird", "Butterfly", "Flower", "Bee"]
  },
  {
    level: 3,
    type: "meaning",
    q: "What does दीपक mean?",
    a: "Lamp",
    choices: ["Bow", "Plate", "Lamp", "Drum"]
  },

  // ── LEVEL 4 (18 questions) — remaining consonants, full vocab, phrases ──────
  {
    level: 4,
    type: "letter",
    q: "Which letter says 'sha'?",
    a: "श",
    choices: ["ष", "स", "श", "ह"]
  },
  {
    level: 4,
    type: "letter",
    q: "Which letter says 'sa'?",
    a: "स",
    choices: ["श", "ष", "ह", "स"]
  },
  {
    level: 4,
    type: "letter",
    q: "Which letter says 'ha'?",
    a: "ह",
    choices: ["स", "श", "ह", "य"]
  },
  {
    level: 4,
    type: "letter",
    q: "Which letter says 'va'?",
    a: "व",
    choices: ["ब", "व", "य", "म"]
  },
  {
    level: 4,
    type: "letter",
    q: "Which letter says 'la'?",
    a: "ल",
    choices: ["र", "ल", "व", "न"]
  },
  {
    level: 4,
    type: "meaning",
    q: "What does हाथी mean?",
    a: "Elephant",
    choices: ["Tiger", "Elephant", "Horse", "Bear"]
  },
  {
    level: 4,
    type: "meaning",
    q: "What does शेर mean?",
    a: "Lion",
    choices: ["Tiger", "Leopard", "Bear", "Lion"]
  },
  {
    level: 4,
    type: "translate",
    q: "How do you say 'Green' in Hindi?",
    a: "हरा",
    choices: ["नीला", "सफेद", "हरा", "काला"]
  },
  {
    level: 4,
    type: "translate",
    q: "How do you say 'Apple' in Hindi?",
    a: "सेब",
    choices: ["आम", "सेब", "केला", "अंगूर"]
  },
  {
    level: 4,
    type: "translate",
    q: "How do you say 'Water' in Hindi?",
    a: "पानी",
    choices: ["खाना", "घर", "पानी", "विद्यालय"]
  },
  {
    level: 4,
    type: "translate",
    q: "How do you say 'School' in Hindi?",
    a: "विद्यालय",
    choices: ["घर", "विद्यालय", "खाना", "पानी"]
  },
  {
    level: 4,
    type: "meaning",
    q: "What does नमस्ते mean?",
    a: "Hello / Greetings",
    choices: ["Good Night", "Thank you", "Hello / Greetings", "Good Morning"]
  },
  {
    level: 4,
    type: "meaning",
    q: "What does धन्यवाद mean?",
    a: "Thank you",
    choices: ["Hello / Greetings", "Sorry", "Thank you", "Please"]
  },
  {
    level: 4,
    type: "meaning",
    q: "What does सुप्रभात mean?",
    a: "Good Morning",
    choices: ["Good Night", "Good Morning", "How are you?", "I am fine"]
  },
  {
    level: 4,
    type: "meaning",
    q: "What does शुभ रात्रि mean?",
    a: "Good Night",
    choices: ["Good Morning", "Good Night", "Thank you", "I am hungry"]
  },
  {
    level: 4,
    type: "translate",
    q: "How do you say 'Yes' in Hindi?",
    a: "हाँ",
    choices: ["नहीं", "कृपया", "हाँ", "धन्यवाद"]
  },
  {
    level: 4,
    type: "translate",
    q: "How do you say 'No' in Hindi?",
    a: "नहीं",
    choices: ["हाँ", "नहीं", "माफ़ करें", "कृपया"]
  },
  {
    level: 4,
    type: "meaning",
    q: "What does बहुत अच्छा mean?",
    a: "Very good",
    choices: ["Let us go", "I need help", "What is this?", "Very good"]
  }
];
