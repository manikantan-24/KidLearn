// Akshara Tamil Language Content
// Language: Tamil (தமிழ்) — for children aged 5–10 learning from scratch
// All strings use double quotes to avoid apostrophe syntax errors.

export const META = {
  name: "Tamil",
  nativeName: "தமிழ்",
  icon: "த",
  color1: "#D32F2F",
  color2: "#B71C1C",
  greeting: "வணக்கம்",
  greetingMeaning: "Hello / Greetings",
  vowelGroupName: "உயிர் எழுத்துக்கள் (Uyir Ezhuthukal)",
  consonantGroupName: "மெய் எழுத்துக்கள் (Mei Ezhuthukal)",
  numbersGroupName: "எண்கள் (Engal)",
  langCode: "ta-IN"
};

// ─── VOWELS ────────────────────────────────────────────────────────────────────
// 12 Tamil vowels with romanisation and an example word
export const VOWELS = [
  { letter: "அ", roman: "a",  example: "அம்மா",    exampleMeaning: "Mother" },
  { letter: "ஆ", roman: "aa", example: "ஆமை",      exampleMeaning: "Tortoise" },
  { letter: "இ", roman: "i",  example: "இலை",      exampleMeaning: "Leaf" },
  { letter: "ஈ", roman: "ee", example: "ஈ",        exampleMeaning: "Fly" },
  { letter: "உ", roman: "u",  example: "உப்பு",    exampleMeaning: "Salt" },
  { letter: "ஊ", roman: "oo", example: "ஊர்",      exampleMeaning: "Town" },
  { letter: "எ", roman: "e",  example: "எலி",      exampleMeaning: "Rat" },
  { letter: "ஏ", roman: "E",  example: "ஏணி",      exampleMeaning: "Ladder" },
  { letter: "ஐ", roman: "ai", example: "ஐந்து",    exampleMeaning: "Five" },
  { letter: "ஒ", roman: "o",  example: "ஒட்டகம்",  exampleMeaning: "Camel" },
  { letter: "ஓ", roman: "O",  example: "ஓடு",      exampleMeaning: "Run" },
  { letter: "ஔ", roman: "au", example: "ஔஷதம்",    exampleMeaning: "Medicine" }
];

// ─── CONSONANTS ────────────────────────────────────────────────────────────────
// 18 Tamil consonants with romanisation and an example word
export const CONSONANTS = [
  { letter: "க",  roman: "ka",       example: "கமல்",        exampleMeaning: "Lotus" },
  { letter: "ங",  roman: "nga",      example: "ங",           exampleMeaning: "(nasal sound)" },
  { letter: "ச",  roman: "sa",       example: "சந்திரன்",    exampleMeaning: "Moon" },
  { letter: "ஞ",  roman: "nya",      example: "ஞாயிறு",     exampleMeaning: "Sunday / Sun" },
  { letter: "ட",  roman: "ta",       example: "டமாரம்",      exampleMeaning: "Drum" },
  { letter: "ண",  roman: "na_retro", example: "ணம்",         exampleMeaning: "(retroflex nasal)" },
  { letter: "த",  roman: "tha",      example: "தாய்",        exampleMeaning: "Mother" },
  { letter: "ந",  roman: "na",       example: "நாய்",        exampleMeaning: "Dog" },
  { letter: "ப",  roman: "pa",       example: "பறவை",        exampleMeaning: "Bird" },
  { letter: "ம",  roman: "ma",       example: "மரம்",        exampleMeaning: "Tree" },
  { letter: "ய",  roman: "ya",       example: "யாளி",        exampleMeaning: "Mythical beast" },
  { letter: "ர",  roman: "ra",       example: "ராஜா",        exampleMeaning: "King" },
  { letter: "ல",  roman: "la",       example: "லதா",         exampleMeaning: "Creeper" },
  { letter: "வ",  roman: "va",       example: "வானம்",       exampleMeaning: "Sky" },
  { letter: "ழ",  roman: "zha",      example: "வாழை",        exampleMeaning: "Banana" },
  { letter: "ள",  roman: "la_retro", example: "வேள்வி",      exampleMeaning: "Sacrifice" },
  { letter: "ற",  roman: "ra_hard",  example: "தற்கு",       exampleMeaning: "For" },
  { letter: "ன",  roman: "na_alv",   example: "நன்றி",       exampleMeaning: "Thanks" }
];

// ─── NUMBERS ───────────────────────────────────────────────────────────────────
// Numbers 1–20 in Tamil
export const NUMBERS = [
  { n: 1,  word: "ஒன்று",       roman: "ondru" },
  { n: 2,  word: "இரண்டு",      roman: "irandu" },
  { n: 3,  word: "மூன்று",      roman: "moondru" },
  { n: 4,  word: "நான்கு",      roman: "naangu" },
  { n: 5,  word: "ஐந்து",       roman: "ainthu" },
  { n: 6,  word: "ஆறு",         roman: "aaru" },
  { n: 7,  word: "ஏழு",         roman: "ezhu" },
  { n: 8,  word: "எட்டு",       roman: "ettu" },
  { n: 9,  word: "ஒன்பது",      roman: "onbadhu" },
  { n: 10, word: "பத்து",       roman: "paththu" },
  { n: 11, word: "பதினொன்று",   roman: "padhinondru" },
  { n: 12, word: "பன்னிரண்டு",  roman: "pannirandu" },
  { n: 13, word: "பதிமூன்று",   roman: "padhimoondru" },
  { n: 14, word: "பதினான்கு",   roman: "padhinaangu" },
  { n: 15, word: "பதினைந்து",   roman: "padhinainthu" },
  { n: 16, word: "பதினாறு",     roman: "padhinaaru" },
  { n: 17, word: "பதினேழு",     roman: "padhinezhu" },
  { n: 18, word: "பதினெட்டு",   roman: "padhinettu" },
  { n: 19, word: "பத்தொன்பது",  roman: "paththonbadhu" },
  { n: 20, word: "இருபது",      roman: "irubadhu" }
];

// ─── VOCABULARY ────────────────────────────────────────────────────────────────
// 7 categories, 8–12 words each
export const VOCAB = [
  { id: "animals", name: "Animals", nativeName: "விலங்குகள்", emoji: "🦁",
    words: [
      { native: "நாய்",         roman: "naai",          english: "Dog",         emoji: "🐕", level: 1 },
      { native: "பூனை",         roman: "poonai",         english: "Cat",         emoji: "🐈", level: 1 },
      { native: "பசு",          roman: "pasu",           english: "Cow",         emoji: "🐄", level: 1 },
      { native: "யானை",         roman: "yaanai",         english: "Elephant",    emoji: "🐘", level: 1 },
      { native: "புலி",         roman: "puli",           english: "Tiger",       emoji: "🐅", level: 2 },
      { native: "சிங்கம்",      roman: "singam",         english: "Lion",        emoji: "🦁", level: 2 },
      { native: "குரங்கு",      roman: "kurangu",        english: "Monkey",      emoji: "🐒", level: 2 },
      { native: "பறவை",         roman: "paravai",        english: "Bird",        emoji: "🐦", level: 2 },
      { native: "மீன்",         roman: "meen",           english: "Fish",        emoji: "🐟", level: 2 },
      { native: "குதிரை",       roman: "kudirai",        english: "Horse",       emoji: "🐴", level: 2 },
      { native: "முயல்",        roman: "muyal",          english: "Rabbit",      emoji: "🐇", level: 3 },
      { native: "கிளி",         roman: "kili",           english: "Parrot",      emoji: "🦜", level: 3 }
    ]
  },
  { id: "colors", name: "Colors", nativeName: "நிறங்கள்", emoji: "🎨",
    words: [
      { native: "சிவப்பு",      roman: "sivappu",        english: "Red",         emoji: "🔴", level: 2 },
      { native: "நீலம்",        roman: "neelam",         english: "Blue",        emoji: "🔵", level: 2 },
      { native: "மஞ்சள்",       roman: "manjal",         english: "Yellow",      emoji: "🟡", level: 2 },
      { native: "பச்சை",        roman: "pachai",         english: "Green",       emoji: "🟢", level: 2 },
      { native: "வெள்ளை",       roman: "vellai",         english: "White",       emoji: "⚪", level: 2 },
      { native: "கருப்பு",      roman: "karuppu",        english: "Black",       emoji: "⚫", level: 2 },
      { native: "ஆரஞ்சு",       roman: "aaranju",        english: "Orange",      emoji: "🟠", level: 3 },
      { native: "இளஞ்சிவப்பு", roman: "ilanjivappu",    english: "Pink",        emoji: "🩷", level: 3 },
      { native: "ஊதா",          roman: "ootha",          english: "Purple",      emoji: "🟣", level: 3 }
    ]
  },
  { id: "fruits", name: "Fruits", nativeName: "பழங்கள்", emoji: "🍎",
    words: [
      { native: "மாம்பழம்",     roman: "maambazham",     english: "Mango",       emoji: "🥭", level: 2 },
      { native: "வாழைப்பழம்",   roman: "valaippazham",   english: "Banana",      emoji: "🍌", level: 2 },
      { native: "ஆப்பிள்",      roman: "aappil",         english: "Apple",       emoji: "🍎", level: 2 },
      { native: "ஆரஞ்சுப்பழம்", roman: "aaranju pazham", english: "Orange",      emoji: "🍊", level: 2 },
      { native: "திராட்சை",     roman: "thiratcai",      english: "Grapes",      emoji: "🍇", level: 3 },
      { native: "தேங்காய்",     roman: "thenkaai",       english: "Coconut",     emoji: "🥥", level: 3 },
      { native: "அன்னாசி",      roman: "annaasi",        english: "Pineapple",   emoji: "🍍", level: 3 },
      { native: "தர்பூசணி",     roman: "tharboosani",    english: "Watermelon",  emoji: "🍉", level: 3 }
    ]
  },
  { id: "vegetables", name: "Vegetables", nativeName: "காய்கறிகள்", emoji: "🥦",
    words: [
      { native: "தக்காளி",          roman: "thakkaali",      english: "Tomato",      emoji: "🍅", level: 3 },
      { native: "உருளைக்கிழங்கு",   roman: "urulaikilangu",  english: "Potato",      emoji: "🥔", level: 3 },
      { native: "வெங்காயம்",         roman: "vengaayam",      english: "Onion",       emoji: "🧅", level: 3 },
      { native: "கேரட்",             roman: "kaerat",         english: "Carrot",      emoji: "🥕", level: 3 },
      { native: "கத்திரிக்காய்",     roman: "kaththirikkaai", english: "Brinjal",     emoji: "🍆", level: 3 },
      { native: "பூசணிக்காய்",       roman: "poosanikkaayi",  english: "Pumpkin",     emoji: "🎃", level: 4 },
      { native: "கீரை",              roman: "keerai",         english: "Spinach",     emoji: "🥬", level: 4 }
    ]
  },
  { id: "family", name: "Family", nativeName: "குடும்பம்", emoji: "👨‍👩‍👧",
    words: [
      { native: "அம்மா",    roman: "amma",    english: "Mother",      emoji: "👩", level: 1 },
      { native: "அப்பா",    roman: "appa",    english: "Father",      emoji: "👨", level: 1 },
      { native: "அக்கா",    roman: "akka",    english: "Sister",      emoji: "👧", level: 1 },
      { native: "அண்ணா",    roman: "anna",    english: "Brother",     emoji: "👦", level: 1 },
      { native: "தாத்தா",   roman: "thaatha", english: "Grandfather", emoji: "👴", level: 2 },
      { native: "பாட்டி",   roman: "paatti",  english: "Grandmother", emoji: "👵", level: 2 },
      { native: "மகன்",     roman: "magan",   english: "Son",         emoji: "👦", level: 3 },
      { native: "மகள்",     roman: "magal",   english: "Daughter",    emoji: "👧", level: 3 }
    ]
  },
  { id: "body", name: "Body Parts", nativeName: "உடல் உறுப்புகள்", emoji: "🫀",
    words: [
      { native: "தலை",      roman: "thalai",   english: "Head",        emoji: "🗣️", level: 2 },
      { native: "கண்",      roman: "kan",      english: "Eye",         emoji: "👁️", level: 2 },
      { native: "காது",     roman: "kaadhu",   english: "Ear",         emoji: "👂", level: 2 },
      { native: "மூக்கு",   roman: "mookku",   english: "Nose",        emoji: "👃", level: 2 },
      { native: "வாய்",     roman: "vaai",     english: "Mouth",       emoji: "👄", level: 2 },
      { native: "கை",       roman: "kai",      english: "Hand",        emoji: "✋", level: 2 },
      { native: "கால்",     roman: "kaal",     english: "Leg",         emoji: "🦵", level: 3 },
      { native: "வயிறு",    roman: "vayiru",   english: "Stomach",     emoji: "🫄", level: 3 },
      { native: "தலைமுடி",  roman: "thalaymudi", english: "Hair",      emoji: "💇", level: 3 },
      { native: "பல்",      roman: "pal",      english: "Teeth",       emoji: "🦷", level: 3 }
    ]
  },
  { id: "greetings_vocab", name: "Common Words", nativeName: "பொதுவான சொற்கள்", emoji: "💬",
    words: [
      { native: "வணக்கம்",        roman: "vanakkam",      english: "Hello",       emoji: "🙏", level: 1 },
      { native: "நன்றி",          roman: "nandri",        english: "Thanks",      emoji: "😊", level: 1 },
      { native: "ஆம்",            roman: "aam",           english: "Yes",         emoji: "✅", level: 1 },
      { native: "இல்லை",          roman: "illai",         english: "No",          emoji: "❌", level: 1 },
      { native: "தயவுசெய்து",     roman: "thayavusaidu",  english: "Please",      emoji: "🙏", level: 2 },
      { native: "மன்னிக்கவும்",   roman: "mannikkavum",   english: "Sorry",       emoji: "😔", level: 2 },
      { native: "தண்ணீர்",        roman: "thanneer",      english: "Water",       emoji: "💧", level: 2 },
      { native: "உணவு",           roman: "unavu",         english: "Food",        emoji: "🍽️", level: 2 },
      { native: "பள்ளி",          roman: "palli",         english: "School",      emoji: "🏫", level: 3 },
      { native: "வீடு",           roman: "veedu",         english: "Home",        emoji: "🏠", level: 3 }
    ]
  }
];

// ─── PHRASES ───────────────────────────────────────────────────────────────────
// 15 everyday Tamil phrases
export const PHRASES = [
  { native: "வணக்கம்",                        roman: "Vanakkam",                      english: "Hello / Greetings" },
  { native: "காலை வணக்கம்",                   roman: "Kaalai Vanakkam",               english: "Good Morning" },
  { native: "மாலை வணக்கம்",                   roman: "Maalai Vanakkam",               english: "Good Evening" },
  { native: "நன்றி",                          roman: "Nandri",                        english: "Thank you" },
  { native: "என் பெயர்...",                   roman: "En peyar...",                   english: "My name is..." },
  { native: "நீங்கள் எப்படி இருக்கீர்கள்?",   roman: "Neengal eppadi irukkireergal?", english: "How are you?" },
  { native: "நான் நலமாக இருக்கிறேன்",         roman: "Naan nalamaaga irukkiren",      english: "I am fine" },
  { native: "எனக்கு பசிக்கிறது",              roman: "Enakku pasikkirathu",           english: "I am hungry" },
  { native: "எனக்கு தண்ணீர் வேண்டும்",        roman: "Enakku thanneer vendum",        english: "I want water" },
  { native: "தயவுசெய்து",                     roman: "Thayavuseithu",                 english: "Please" },
  { native: "மன்னிக்கவும்",                   roman: "Mannikkavum",                   english: "Sorry" },
  { native: "நல்ல இரவு",                      roman: "Nalla iravu",                   english: "Good night" },
  { native: "வாருங்கள்",                      roman: "Vaarungal",                     english: "Please come" },
  { native: "இது என்ன?",                      roman: "Idhu enna?",                    english: "What is this?" },
  { native: "நன்றாக படி",                     roman: "Nandraaga padi",                english: "Study well" }
];

// ─── QUIZ ──────────────────────────────────────────────────────────────────────
// 72 questions spread across 4 levels (~18 each).
// Levels:
//   1 — vowels, numbers 1-5, animals, family
//   2 — first 10 consonants, numbers 6-10, colors, fruits
//   3 — next consonants (11-18), numbers 11-20, vegetables, body parts
//   4 — remaining vocab & phrases, mixed review
export const QUIZ = [

  // ════════════════════════════════════════════════════════════════════════════
  // LEVEL 1 — Vowels · Numbers 1-5 · Animals · Family          (18 questions)
  // ════════════════════════════════════════════════════════════════════════════
  {
    level: 1,
    type: "letter_sound",
    q: "Which letter says 'a'?",
    a: "அ",
    choices: ["அ", "ஆ", "இ", "உ"]
  },
  {
    level: 1,
    type: "letter_sound",
    q: "Which letter says 'aa'?",
    a: "ஆ",
    choices: ["அ", "ஆ", "ஈ", "ஊ"]
  },
  {
    level: 1,
    type: "letter_sound",
    q: "Which letter says 'i'?",
    a: "இ",
    choices: ["இ", "ஈ", "எ", "ஏ"]
  },
  {
    level: 1,
    type: "letter_sound",
    q: "Which letter says 'ee'?",
    a: "ஈ",
    choices: ["இ", "ஈ", "ஏ", "ஐ"]
  },
  {
    level: 1,
    type: "letter_sound",
    q: "Which letter says 'u'?",
    a: "உ",
    choices: ["உ", "ஊ", "அ", "ஒ"]
  },
  {
    level: 1,
    type: "word_meaning",
    q: "What does அம்மா mean?",
    a: "Mother",
    choices: ["Mother", "Father", "Sister", "Grandmother"]
  },
  {
    level: 1,
    type: "word_meaning",
    q: "What does நாய் mean?",
    a: "Dog",
    choices: ["Cat", "Dog", "Bird", "Fish"]
  },
  {
    level: 1,
    type: "word_meaning",
    q: "What does பூனை mean?",
    a: "Cat",
    choices: ["Dog", "Cat", "Cow", "Rabbit"]
  },
  {
    level: 1,
    type: "translate_to_tamil",
    q: "How do you say 'Mother' in Tamil?",
    a: "அம்மா",
    choices: ["அம்மா", "அப்பா", "அக்கா", "அண்ணா"]
  },
  {
    level: 1,
    type: "translate_to_tamil",
    q: "How do you say 'Father' in Tamil?",
    a: "அப்பா",
    choices: ["அம்மா", "அப்பா", "தாத்தா", "பாட்டி"]
  },
  {
    level: 1,
    type: "number",
    q: "What is the number 1 in Tamil?",
    a: "ஒன்று",
    choices: ["ஒன்று", "இரண்டு", "மூன்று", "நான்கு"]
  },
  {
    level: 1,
    type: "number",
    q: "What is the number 2 in Tamil?",
    a: "இரண்டு",
    choices: ["ஒன்று", "இரண்டு", "மூன்று", "ஐந்து"]
  },
  {
    level: 1,
    type: "number",
    q: "What is the number 3 in Tamil?",
    a: "மூன்று",
    choices: ["இரண்டு", "மூன்று", "நான்கு", "ஐந்து"]
  },
  {
    level: 1,
    type: "number",
    q: "What is the number 4 in Tamil?",
    a: "நான்கு",
    choices: ["ஒன்று", "மூன்று", "நான்கு", "ஐந்து"]
  },
  {
    level: 1,
    type: "number",
    q: "What is the number 5 in Tamil?",
    a: "ஐந்து",
    choices: ["இரண்டு", "நான்கு", "ஐந்து", "ஆறு"]
  },
  {
    level: 1,
    type: "word_meaning",
    q: "What does யானை mean?",
    a: "Elephant",
    choices: ["Tiger", "Elephant", "Horse", "Monkey"]
  },
  {
    level: 1,
    type: "translate_to_tamil",
    q: "How do you say 'Sister' in Tamil?",
    a: "அக்கா",
    choices: ["அண்ணா", "அக்கா", "மகள்", "மகன்"]
  },
  {
    level: 1,
    type: "translate_to_tamil",
    q: "How do you say 'Brother' in Tamil?",
    a: "அண்ணா",
    choices: ["அப்பா", "அம்மா", "அண்ணா", "தாத்தா"]
  },

  // ════════════════════════════════════════════════════════════════════════════
  // LEVEL 2 — Consonants 1-10 · Numbers 6-10 · Colors · Fruits (18 questions)
  // ════════════════════════════════════════════════════════════════════════════
  {
    level: 2,
    type: "letter_sound",
    q: "Which letter says 'ka'?",
    a: "க",
    choices: ["க", "ச", "ட", "த"]
  },
  {
    level: 2,
    type: "letter_sound",
    q: "Which letter says 'sa'?",
    a: "ச",
    choices: ["க", "ச", "ஞ", "ண"]
  },
  {
    level: 2,
    type: "letter_sound",
    q: "Which letter says 'nya'?",
    a: "ஞ",
    choices: ["ங", "ஞ", "ண", "ந"]
  },
  {
    level: 2,
    type: "letter_sound",
    q: "Which letter says 'ta'?",
    a: "ட",
    choices: ["க", "ட", "த", "ப"]
  },
  {
    level: 2,
    type: "letter_sound",
    q: "Which letter says 'tha'?",
    a: "த",
    choices: ["ட", "த", "ந", "ப"]
  },
  {
    level: 2,
    type: "number",
    q: "What is the number 6 in Tamil?",
    a: "ஆறு",
    choices: ["ஐந்து", "ஆறு", "ஏழு", "எட்டு"]
  },
  {
    level: 2,
    type: "number",
    q: "What is the number 7 in Tamil?",
    a: "ஏழு",
    choices: ["ஆறு", "ஏழு", "எட்டு", "ஒன்பது"]
  },
  {
    level: 2,
    type: "number",
    q: "What is the number 8 in Tamil?",
    a: "எட்டு",
    choices: ["ஏழு", "எட்டு", "ஒன்பது", "பத்து"]
  },
  {
    level: 2,
    type: "number",
    q: "What is the number 9 in Tamil?",
    a: "ஒன்பது",
    choices: ["எட்டு", "ஒன்பது", "பத்து", "ஆறு"]
  },
  {
    level: 2,
    type: "number",
    q: "What is the number 10 in Tamil?",
    a: "பத்து",
    choices: ["ஒன்பது", "பத்து", "பதினொன்று", "ஏழு"]
  },
  {
    level: 2,
    type: "translate_to_tamil",
    q: "How do you say 'Red' in Tamil?",
    a: "சிவப்பு",
    choices: ["நீலம்", "சிவப்பு", "மஞ்சள்", "பச்சை"]
  },
  {
    level: 2,
    type: "translate_to_tamil",
    q: "How do you say 'Blue' in Tamil?",
    a: "நீலம்",
    choices: ["சிவப்பு", "நீலம்", "கருப்பு", "வெள்ளை"]
  },
  {
    level: 2,
    type: "word_meaning",
    q: "What does மஞ்சள் mean?",
    a: "Yellow",
    choices: ["Yellow", "Green", "Orange", "White"]
  },
  {
    level: 2,
    type: "word_meaning",
    q: "What does பச்சை mean?",
    a: "Green",
    choices: ["Blue", "Purple", "Green", "Black"]
  },
  {
    level: 2,
    type: "translate_to_tamil",
    q: "How do you say 'Mango' in Tamil?",
    a: "மாம்பழம்",
    choices: ["வாழைப்பழம்", "மாம்பழம்", "ஆப்பிள்", "திராட்சை"]
  },
  {
    level: 2,
    type: "translate_to_tamil",
    q: "How do you say 'Banana' in Tamil?",
    a: "வாழைப்பழம்",
    choices: ["மாம்பழம்", "வாழைப்பழம்", "அன்னாசி", "தேங்காய்"]
  },
  {
    level: 2,
    type: "word_meaning",
    q: "What does தேங்காய் mean?",
    a: "Coconut",
    choices: ["Pineapple", "Watermelon", "Coconut", "Grapes"]
  },
  {
    level: 2,
    type: "letter_sound",
    q: "Which letter says 'pa'?",
    a: "ப",
    choices: ["ம", "ப", "ய", "ர"]
  },

  // ════════════════════════════════════════════════════════════════════════════
  // LEVEL 3 — Consonants 11-18 · Numbers 11-20 · Vegetables · Body (18 questions)
  // ════════════════════════════════════════════════════════════════════════════
  {
    level: 3,
    type: "letter_sound",
    q: "Which letter says 'ma'?",
    a: "ம",
    choices: ["ப", "ம", "ய", "வ"]
  },
  {
    level: 3,
    type: "letter_sound",
    q: "Which letter says 'ya'?",
    a: "ய",
    choices: ["ர", "ல", "ய", "வ"]
  },
  {
    level: 3,
    type: "letter_sound",
    q: "Which letter says 'ra'?",
    a: "ர",
    choices: ["ல", "ர", "வ", "ழ"]
  },
  {
    level: 3,
    type: "letter_sound",
    q: "Which letter says 'va'?",
    a: "வ",
    choices: ["ய", "ர", "ல", "வ"]
  },
  {
    level: 3,
    type: "letter_sound",
    q: "Which letter says 'zha'?",
    a: "ழ",
    choices: ["ல", "ள", "ழ", "ற"]
  },
  {
    level: 3,
    type: "number",
    q: "What is the number 11 in Tamil?",
    a: "பதினொன்று",
    choices: ["பத்து", "பதினொன்று", "பன்னிரண்டு", "பதிமூன்று"]
  },
  {
    level: 3,
    type: "number",
    q: "What is the number 12 in Tamil?",
    a: "பன்னிரண்டு",
    choices: ["பதினொன்று", "பன்னிரண்டு", "பதிமூன்று", "பதினான்கு"]
  },
  {
    level: 3,
    type: "number",
    q: "What is the number 15 in Tamil?",
    a: "பதினைந்து",
    choices: ["பதினான்கு", "பதினைந்து", "பதினாறு", "பதினேழு"]
  },
  {
    level: 3,
    type: "number",
    q: "What is the number 20 in Tamil?",
    a: "இருபது",
    choices: ["பதினெட்டு", "பத்தொன்பது", "இருபது", "பத்து"]
  },
  {
    level: 3,
    type: "translate_to_tamil",
    q: "How do you say 'Tomato' in Tamil?",
    a: "தக்காளி",
    choices: ["வெங்காயம்", "தக்காளி", "கேரட்", "கீரை"]
  },
  {
    level: 3,
    type: "translate_to_tamil",
    q: "How do you say 'Potato' in Tamil?",
    a: "உருளைக்கிழங்கு",
    choices: ["தக்காளி", "உருளைக்கிழங்கு", "கத்திரிக்காய்", "பூசணிக்காய்"]
  },
  {
    level: 3,
    type: "word_meaning",
    q: "What does வெங்காயம் mean?",
    a: "Onion",
    choices: ["Carrot", "Onion", "Brinjal", "Spinach"]
  },
  {
    level: 3,
    type: "word_meaning",
    q: "What does கீரை mean?",
    a: "Spinach",
    choices: ["Pumpkin", "Brinjal", "Spinach", "Tomato"]
  },
  {
    level: 3,
    type: "translate_to_tamil",
    q: "How do you say 'Head' in Tamil?",
    a: "தலை",
    choices: ["கண்", "தலை", "காது", "மூக்கு"]
  },
  {
    level: 3,
    type: "translate_to_tamil",
    q: "How do you say 'Eye' in Tamil?",
    a: "கண்",
    choices: ["தலை", "கண்", "வாய்", "கை"]
  },
  {
    level: 3,
    type: "word_meaning",
    q: "What does மூக்கு mean?",
    a: "Nose",
    choices: ["Mouth", "Nose", "Ear", "Hand"]
  },
  {
    level: 3,
    type: "word_meaning",
    q: "What does வயிறு mean?",
    a: "Stomach",
    choices: ["Hair", "Teeth", "Leg", "Stomach"]
  },
  {
    level: 3,
    type: "number",
    q: "What is the number 18 in Tamil?",
    a: "பதினெட்டு",
    choices: ["பதினேழு", "பதினெட்டு", "பத்தொன்பது", "இருபது"]
  },

  // ════════════════════════════════════════════════════════════════════════════
  // LEVEL 4 — Mixed vocab, greetings, phrases, full review      (18 questions)
  // ════════════════════════════════════════════════════════════════════════════
  {
    level: 4,
    type: "translate_to_tamil",
    q: "How do you say 'Hello' in Tamil?",
    a: "வணக்கம்",
    choices: ["நன்றி", "வணக்கம்", "மன்னிக்கவும்", "தயவுசெய்து"]
  },
  {
    level: 4,
    type: "translate_to_tamil",
    q: "How do you say 'Thank you' in Tamil?",
    a: "நன்றி",
    choices: ["வணக்கம்", "நன்றி", "ஆம்", "இல்லை"]
  },
  {
    level: 4,
    type: "word_meaning",
    q: "What does தண்ணீர் mean?",
    a: "Water",
    choices: ["Food", "Water", "School", "Home"]
  },
  {
    level: 4,
    type: "word_meaning",
    q: "What does உணவு mean?",
    a: "Food",
    choices: ["Water", "Food", "Home", "School"]
  },
  {
    level: 4,
    type: "translate_to_tamil",
    q: "How do you say 'Sorry' in Tamil?",
    a: "மன்னிக்கவும்",
    choices: ["தயவுசெய்து", "மன்னிக்கவும்", "நன்றி", "இல்லை"]
  },
  {
    level: 4,
    type: "word_meaning",
    q: "What does பள்ளி mean?",
    a: "School",
    choices: ["Home", "School", "Water", "Food"]
  },
  {
    level: 4,
    type: "translate_to_tamil",
    q: "How do you say 'Yes' in Tamil?",
    a: "ஆம்",
    choices: ["இல்லை", "ஆம்", "நன்றி", "வணக்கம்"]
  },
  {
    level: 4,
    type: "translate_to_tamil",
    q: "How do you say 'No' in Tamil?",
    a: "இல்லை",
    choices: ["ஆம்", "இல்லை", "தயவுசெய்து", "மன்னிக்கவும்"]
  },
  {
    level: 4,
    type: "word_meaning",
    q: "What does காலை வணக்கம் mean?",
    a: "Good Morning",
    choices: ["Good Evening", "Good Morning", "Good Night", "Hello"]
  },
  {
    level: 4,
    type: "word_meaning",
    q: "What does நல்ல இரவு mean?",
    a: "Good night",
    choices: ["Good Morning", "Good Evening", "Good night", "How are you?"]
  },
  {
    level: 4,
    type: "word_meaning",
    q: "What does எனக்கு பசிக்கிறது mean?",
    a: "I am hungry",
    choices: ["I am fine", "I am hungry", "I want water", "How are you?"]
  },
  {
    level: 4,
    type: "word_meaning",
    q: "What does நான் நலமாக இருக்கிறேன் mean?",
    a: "I am fine",
    choices: ["I am hungry", "I am fine", "I want water", "Good night"]
  },
  {
    level: 4,
    type: "translate_to_tamil",
    q: "How do you say 'Lion' in Tamil?",
    a: "சிங்கம்",
    choices: ["புலி", "சிங்கம்", "குரங்கு", "யானை"]
  },
  {
    level: 4,
    type: "translate_to_tamil",
    q: "How do you say 'Grandfather' in Tamil?",
    a: "தாத்தா",
    choices: ["பாட்டி", "தாத்தா", "அண்ணா", "மகன்"]
  },
  {
    level: 4,
    type: "word_meaning",
    q: "What does பாட்டி mean?",
    a: "Grandmother",
    choices: ["Grandfather", "Grandmother", "Mother", "Daughter"]
  },
  {
    level: 4,
    type: "letter_sound",
    q: "Which letter says 'ra_hard'?",
    a: "ற",
    choices: ["ர", "ல", "ழ", "ற"]
  },
  {
    level: 4,
    type: "word_meaning",
    q: "What does இது என்ன? mean?",
    a: "What is this?",
    choices: ["How are you?", "What is this?", "Study well", "Please come"]
  },
  {
    level: 4,
    type: "word_meaning",
    q: "What does வாருங்கள் mean?",
    a: "Please come",
    choices: ["Please", "Sorry", "Study well", "Please come"]
  }
];
