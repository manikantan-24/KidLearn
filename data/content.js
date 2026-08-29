/**
 * Akshara Content Database
 * All educational content: stories, math, letters, extras
 * Loaded as ES module — works offline without CORS issues
 */

// ============================================================
// STORIES
// ============================================================
export const STORIES = [
  {
    id: 'story_001',
    title: 'Toby the Brave Little Train',
    emoji: '🚂',
    theme: 'train-adventure',
    ageRange: [3, 7],
    duration: 5,
    difficulty: 'beginner',
    tags: ['trains', 'bravery', 'friendship'],
    color: '#4D96FF',
    moralLesson: 'Being brave means trying even when you\'re scared',
    badge: '🏅',
    badgeName: 'Brave Explorer',
    pages: [
      {
        id: 'p1',
        text: 'Toby was a small blue train who lived in a big, busy station.',
        highlight: ['small', 'blue', 'train', 'station'],
        sound: 'train-station',
        emoji: '🚂🏪'
      },
      {
        id: 'p2',
        text: 'Every morning, Toby would watch the big trains zoom past. They were so fast and strong!',
        highlight: ['big', 'trains', 'fast', 'strong'],
        sound: 'train-whoosh',
        emoji: '🚄💨'
      },
      {
        id: 'p3',
        text: '"I wish I could be brave like them," said Toby with a little sigh.',
        highlight: ['brave', 'wish'],
        sound: 'sigh',
        emoji: '😔🚂'
      },
      {
        id: 'p4',
        text: 'One day, a baby bunny got stuck on the tracks! Everyone was too scared to help.',
        highlight: ['baby', 'bunny', 'stuck', 'scared'],
        sound: 'gasp',
        emoji: '🐰😱'
      },
      {
        id: 'p5',
        text: 'Toby\'s heart thumped loudly. He was scared too. But he took a deep breath...',
        highlight: ['heart', 'scared', 'breath'],
        sound: 'heartbeat',
        emoji: '❤️🚂'
      },
      {
        id: 'p6',
        text: 'CHUGGA CHUGGA CHUGGA! Toby raced down the tracks and gently nudged the bunny to safety!',
        highlight: ['raced', 'gently', 'safety'],
        sound: 'train-fast',
        emoji: '🚂💨🐰'
      },
      {
        id: 'p7',
        text: '"You are the bravest train I ever saw!" cheered everyone at the station.',
        highlight: ['bravest', 'cheered', 'station'],
        sound: 'cheer',
        emoji: '🎉🚂⭐'
      },
      {
        id: 'p8',
        text: 'Toby smiled the biggest smile. He learned that being brave means helping others, even when you feel scared.',
        highlight: ['brave', 'helping', 'scared'],
        sound: 'happy',
        emoji: '😊🚂🌟'
      }
    ],
    quiz: [
      { q: 'What color is Toby the train?', options: ['Red', 'Blue', 'Green', 'Yellow'], answer: 1 },
      { q: 'Who got stuck on the tracks?', options: ['A dog', 'A cat', 'A baby bunny', 'A bird'], answer: 2 },
      { q: 'What did Toby do?', options: ['He ran away', 'He called for help', 'He rescued the bunny', 'He went to sleep'], answer: 2 }
    ]
  },
  {
    id: 'story_002',
    title: 'Benny the Counting Bear',
    emoji: '🐻',
    theme: 'numbers',
    ageRange: [3, 6],
    duration: 5,
    difficulty: 'beginner',
    tags: ['counting', 'bears', 'forest', 'math'],
    color: '#FFD166',
    moralLesson: 'Numbers are everywhere and counting is fun!',
    badge: '🔢',
    badgeName: 'Number Wizard',
    pages: [
      {
        id: 'p1',
        text: 'Benny Bear loved to count everything he saw in the forest!',
        highlight: ['count', 'forest'],
        sound: 'forest',
        emoji: '🐻🌲'
      },
      {
        id: 'p2',
        text: '"ONE shiny red apple!" Benny called out, finding it under a big oak tree.',
        highlight: ['ONE', 'apple'],
        sound: 'bite',
        emoji: '1️⃣🍎'
      },
      {
        id: 'p3',
        text: '"TWO yellow butterflies!" he laughed as they fluttered around his nose.',
        highlight: ['TWO', 'butterflies'],
        sound: 'flutter',
        emoji: '2️⃣🦋🦋'
      },
      {
        id: 'p4',
        text: '"THREE hopping frogs!" Benny counted as they leaped over the stream.',
        highlight: ['THREE', 'frogs'],
        sound: 'ribbit',
        emoji: '3️⃣🐸🐸🐸'
      },
      {
        id: 'p5',
        text: '"FOUR tall sunflowers!" he smiled, standing on his tiptoes to smell them.',
        highlight: ['FOUR', 'sunflowers'],
        sound: 'sniff',
        emoji: '4️⃣🌻🌻🌻🌻'
      },
      {
        id: 'p6',
        text: '"FIVE little birds singing in the tree!" Benny listened and counted carefully.',
        highlight: ['FIVE', 'birds'],
        sound: 'birds',
        emoji: '5️⃣🐦🐦🐦🐦🐦'
      },
      {
        id: 'p7',
        text: 'That night, Benny told his mama, "I counted all the way to FIVE today!"',
        highlight: ['FIVE', 'counted'],
        sound: 'cozy',
        emoji: '🐻🌙'
      },
      {
        id: 'p8',
        text: '"Well done, Benny!" said Mama. "Tomorrow we will count all the way to TEN!"',
        highlight: ['TEN', 'count'],
        sound: 'happy',
        emoji: '🐻💕⭐'
      }
    ],
    quiz: [
      { q: 'How many butterflies did Benny see?', options: ['One', 'Two', 'Three', 'Four'], answer: 1 },
      { q: 'How many frogs were hopping?', options: ['Two', 'Three', 'Four', 'Five'], answer: 1 },
      { q: 'What number did Benny count up to?', options: ['Three', 'Four', 'Five', 'Ten'], answer: 2 }
    ]
  },
  {
    id: 'story_003',
    title: 'Mia and the Missing Letter',
    emoji: '📚',
    theme: 'alphabet',
    ageRange: [4, 7],
    duration: 5,
    difficulty: 'beginner',
    tags: ['letters', 'alphabet', 'adventure', 'reading'],
    color: '#C77DFF',
    moralLesson: 'Every letter is important — together they make words!',
    badge: '📖',
    badgeName: 'Word Explorer',
    pages: [
      {
        id: 'p1',
        text: 'Mia lived in a magical land where letters floated in the sky like colorful balloons.',
        highlight: ['magical', 'letters', 'colorful'],
        sound: 'magic',
        emoji: '🌈🔤'
      },
      {
        id: 'p2',
        text: 'One morning, the letter "M" went missing! All the words with M disappeared.',
        highlight: ['missing', 'disappeared'],
        sound: 'pop',
        emoji: '❓🔤'
      },
      {
        id: 'p3',
        text: '"No more MOON, no more MOON, no more MONKEY!" cried the people of Letter Land.',
        highlight: ['MOON', 'MONKEY'],
        sound: 'sad',
        emoji: '🌙🐵❌'
      },
      {
        id: 'p4',
        text: 'Mia said, "I will find the letter M!" She packed her bag and set off bravely.',
        highlight: ['Mia', 'bravely'],
        sound: 'adventure',
        emoji: '👧🎒'
      },
      {
        id: 'p5',
        text: 'She looked under the Mountains. She searched through the Meadows. She even peeked inside the Magic Cave!',
        highlight: ['Mountains', 'Meadows', 'Magic'],
        sound: 'search',
        emoji: '⛰️🌿🪄'
      },
      {
        id: 'p6',
        text: 'Finally, she found the letter M hiding behind a big mushroom, feeling very lonely.',
        highlight: ['found', 'mushroom', 'lonely'],
        sound: 'discovery',
        emoji: '🍄🔤😢'
      },
      {
        id: 'p7',
        text: '"Don\'t be lonely, M!" said Mia. "You are one of the most magical letters of all!"',
        highlight: ['magical', 'M'],
        sound: 'warm',
        emoji: '💕🔤'
      },
      {
        id: 'p8',
        text: 'The letter M flew back to the sky, and soon MOON, MUSIC, and MAGIC filled the land once more!',
        highlight: ['MOON', 'MUSIC', 'MAGIC'],
        sound: 'celebration',
        emoji: '🌙🎵✨'
      }
    ],
    quiz: [
      { q: 'What letter went missing?', options: ['A', 'B', 'M', 'S'], answer: 2 },
      { q: 'Where was the letter hiding?', options: ['In a cave', 'Behind a mushroom', 'Under water', 'In a tree'], answer: 1 },
      { q: 'Which word needs the letter M?', options: ['APPLE', 'BEAR', 'MOON', 'STAR'], answer: 2 }
    ]
  },
  {
    id: 'story_004',
    title: 'Charlie the Kind Car',
    emoji: '🚗',
    theme: 'car-adventure',
    ageRange: [3, 6],
    duration: 5,
    difficulty: 'beginner',
    tags: ['cars', 'kindness', 'sharing', 'friendship'],
    color: '#FF6B9D',
    moralLesson: 'Kindness and sharing make the world a better place',
    badge: '💗',
    badgeName: 'Kind Heart',
    pages: [
      {
        id: 'p1',
        text: 'Charlie was a cheerful red car who loved zooming through Sunshine Town.',
        highlight: ['cheerful', 'red', 'car'],
        sound: 'car-engine',
        emoji: '🚗☀️'
      },
      {
        id: 'p2',
        text: 'Charlie always stopped to say hello to everyone he passed on the road.',
        highlight: ['stopped', 'hello', 'everyone'],
        sound: 'beep',
        emoji: '🚗👋'
      },
      {
        id: 'p3',
        text: 'One rainy day, Charlie saw a little bicycle with a flat tire, looking very sad.',
        highlight: ['rainy', 'bicycle', 'flat', 'sad'],
        sound: 'rain',
        emoji: '🌧️🚲😢'
      },
      {
        id: 'p4',
        text: '"Don\'t worry, friend!" said Charlie. "I can give you a push to the repair shop!"',
        highlight: ['friend', 'help', 'repair'],
        sound: 'kind',
        emoji: '🚗🤝🚲'
      },
      {
        id: 'p5',
        text: 'At the repair shop, the mechanic fixed the bicycle\'s tire. "Thank you, Charlie!"',
        highlight: ['fixed', 'tire', 'Thank you'],
        sound: 'happy',
        emoji: '🔧✅🚲'
      },
      {
        id: 'p6',
        text: 'Charlie smiled. Helping others made his engine hum with joy!',
        highlight: ['helping', 'joy'],
        sound: 'purr',
        emoji: '🚗💛'
      },
      {
        id: 'p7',
        text: 'Word spread around Sunshine Town about Charlie\'s kindness. Everyone wanted to be his friend!',
        highlight: ['kindness', 'friend'],
        sound: 'cheer',
        emoji: '🌟🚗👫'
      },
      {
        id: 'p8',
        text: 'Charlie learned: a small act of kindness can make someone\'s whole day sunshine bright!',
        highlight: ['kindness', 'sunshine'],
        sound: 'warm',
        emoji: '☀️❤️🚗'
      }
    ],
    quiz: [
      { q: 'What color is Charlie?', options: ['Blue', 'Green', 'Yellow', 'Red'], answer: 3 },
      { q: 'What happened to the bicycle?', options: ['It was lost', 'It had a flat tire', 'It was too fast', 'It was broken'], answer: 1 },
      { q: 'What made Charlie\'s engine hum with joy?', options: ['Going fast', 'Eating fuel', 'Helping others', 'Winning a race'], answer: 2 }
    ]
  },
  {
    id: 'story_005',
    title: 'Jungle Colors Adventure',
    emoji: '🦜',
    theme: 'colors',
    ageRange: [3, 5],
    duration: 5,
    difficulty: 'beginner',
    tags: ['colors', 'jungle', 'animals', 'learning'],
    color: '#6BCB77',
    moralLesson: 'Colors make the world bright and beautiful!',
    badge: '🎨',
    badgeName: 'Color Wizard',
    pages: [
      {
        id: 'p1',
        text: 'Deep in the colorful jungle, a little parrot named Pip loved to collect colors.',
        highlight: ['colorful', 'jungle', 'parrot'],
        sound: 'jungle',
        emoji: '🦜🌴'
      },
      {
        id: 'p2',
        text: 'She saw a RED strawberry in the morning light. "RED is for ripe and delicious!"',
        highlight: ['RED', 'strawberry'],
        sound: 'bird-happy',
        emoji: '🍓❤️'
      },
      {
        id: 'p3',
        text: 'A YELLOW sun peeked through the leaves. "YELLOW is for sunshine and smiles!"',
        highlight: ['YELLOW', 'sun'],
        sound: 'cheerful',
        emoji: '🌞💛'
      },
      {
        id: 'p4',
        text: 'She found BLUE rain drops on a spider\'s web. "BLUE is for water and sky!"',
        highlight: ['BLUE', 'rain', 'sky'],
        sound: 'water-drop',
        emoji: '💧🌐'
      },
      {
        id: 'p5',
        text: 'GREEN leaves waved hello from every tree. "GREEN is for growing things!"',
        highlight: ['GREEN', 'leaves', 'growing'],
        sound: 'rustle',
        emoji: '🍃💚'
      },
      {
        id: 'p6',
        text: 'A PURPLE flower bloomed nearby. "PURPLE is for magic and mystery!"',
        highlight: ['PURPLE', 'flower'],
        sound: 'magic',
        emoji: '💜🌸'
      },
      {
        id: 'p7',
        text: 'ORANGE mangoes hung from the trees. "ORANGE is for juicy and sweet!"',
        highlight: ['ORANGE', 'mangoes', 'sweet'],
        sound: 'yummy',
        emoji: '🥭🧡'
      },
      {
        id: 'p8',
        text: 'Pip painted all the colors together and made the most beautiful rainbow the jungle had ever seen!',
        highlight: ['colors', 'rainbow', 'beautiful'],
        sound: 'celebration',
        emoji: '🌈🦜✨'
      }
    ],
    quiz: [
      { q: 'What animal is Pip?', options: ['A monkey', 'A parrot', 'A tiger', 'An elephant'], answer: 1 },
      { q: 'What color is for sunshine?', options: ['Blue', 'Red', 'Yellow', 'Green'], answer: 2 },
      { q: 'What did Pip make at the end?', options: ['A painting', 'A rainbow', 'A nest', 'A bridge'], answer: 1 }
    ]
  }
];

// ============================================================
// MATH CONTENT
// ============================================================
export const MATH_CONTENT = {
  counting: {
    levels: [
      { level: 1, maxCount: 5, emoji: '⭐', name: 'Stars' },
      { level: 2, maxCount: 10, emoji: '🍎', name: 'Apples' },
      { level: 3, maxCount: 15, emoji: '🐸', name: 'Frogs' },
      { level: 4, maxCount: 20, emoji: '🦋', name: 'Butterflies' }
    ],
    emojis: ['⭐', '🍎', '🐸', '🦋', '🌸', '🐝', '🎈', '🍭', '🚂', '🐻']
  },

  numberRecognition: {
    numbers: Array.from({ length: 20 }, (_, i) => ({
      value: i + 1,
      word: ['one','two','three','four','five','six','seven','eight','nine','ten',
             'eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen','twenty'][i]
    }))
  },

  addition: {
    levels: [
      {
        level: 1, name: 'Easy', description: 'Adding up to 5',
        problems: [
          { a: 1, b: 1 }, { a: 1, b: 2 }, { a: 2, b: 1 }, { a: 2, b: 2 },
          { a: 1, b: 3 }, { a: 3, b: 1 }, { a: 2, b: 3 }, { a: 1, b: 4 }, { a: 4, b: 1 }, { a: 0, b: 5 }
        ]
      },
      {
        level: 2, name: 'Medium', description: 'Adding up to 10',
        problems: [
          { a: 3, b: 4 }, { a: 4, b: 3 }, { a: 5, b: 5 }, { a: 6, b: 2 }, { a: 2, b: 7 },
          { a: 3, b: 6 }, { a: 7, b: 3 }, { a: 4, b: 5 }, { a: 8, b: 2 }, { a: 9, b: 1 }
        ]
      },
      {
        level: 3, name: 'Hard', description: 'Adding up to 20',
        problems: [
          { a: 8, b: 5 }, { a: 7, b: 6 }, { a: 9, b: 8 }, { a: 6, b: 7 }, { a: 11, b: 4 },
          { a: 12, b: 5 }, { a: 8, b: 9 }, { a: 13, b: 7 }, { a: 14, b: 6 }, { a: 15, b: 5 }
        ]
      }
    ]
  },

  subtraction: {
    levels: [
      {
        level: 1, name: 'Easy', description: 'Subtracting from up to 5',
        problems: [
          { a: 2, b: 1 }, { a: 3, b: 1 }, { a: 3, b: 2 }, { a: 4, b: 1 }, { a: 4, b: 2 },
          { a: 4, b: 3 }, { a: 5, b: 1 }, { a: 5, b: 2 }, { a: 5, b: 3 }, { a: 5, b: 4 }
        ]
      },
      {
        level: 2, name: 'Medium', description: 'Subtracting from up to 10',
        problems: [
          { a: 6, b: 3 }, { a: 7, b: 4 }, { a: 8, b: 5 }, { a: 9, b: 3 }, { a: 10, b: 4 },
          { a: 8, b: 3 }, { a: 9, b: 6 }, { a: 10, b: 7 }, { a: 7, b: 5 }, { a: 6, b: 4 }
        ]
      }
    ]
  },

  patterns: [
    { sequence: ['🔴', '🔵', '🔴', '🔵', '?'], answer: '🔴', type: 'AB' },
    { sequence: ['⭐', '⭐', '🌙', '⭐', '⭐', '?'], answer: '🌙', type: 'AAB' },
    { sequence: ['🔺', '🔶', '🔺', '🔶', '🔺', '?'], answer: '🔶', type: 'AB' },
    { sequence: ['🐱', '🐶', '🐱', '🐶', '?'], answer: '🐱', type: 'AB' },
    { sequence: ['1', '2', '3', '4', '?'], answer: '5', type: 'count' },
    { sequence: ['2', '4', '6', '8', '?'], answer: '10', type: 'even' },
    { sequence: ['🟢', '🟡', '🔴', '🟢', '🟡', '?'], answer: '🔴', type: 'ABC' }
  ],

  numberWords: [
    { number: 1, word: 'ONE', emoji: '☝️' },
    { number: 2, word: 'TWO', emoji: '✌️' },
    { number: 3, word: 'THREE', emoji: '🤟' },
    { number: 4, word: 'FOUR', emoji: '🖐️' },
    { number: 5, word: 'FIVE', emoji: '✋' },
    { number: 6, word: 'SIX', emoji: '6️⃣' },
    { number: 7, word: 'SEVEN', emoji: '7️⃣' },
    { number: 8, word: 'EIGHT', emoji: '8️⃣' },
    { number: 9, word: 'NINE', emoji: '9️⃣' },
    { number: 10, word: 'TEN', emoji: '🔟' }
  ]
};

// ============================================================
// LETTERS & LITERACY CONTENT
// ============================================================
export const LETTERS_CONTENT = {
  alphabet: [
    { letter: 'A', word: 'Apple', emoji: '🍎', sound: 'æ', phonics: '/æ/ like in Apple' },
    { letter: 'B', word: 'Bear', emoji: '🐻', sound: 'b', phonics: '/b/ like in Bear' },
    { letter: 'C', word: 'Cat', emoji: '🐱', sound: 'k', phonics: '/k/ like in Cat' },
    { letter: 'D', word: 'Dog', emoji: '🐶', sound: 'd', phonics: '/d/ like in Dog' },
    { letter: 'E', word: 'Egg', emoji: '🥚', sound: 'ɛ', phonics: '/ɛ/ like in Egg' },
    { letter: 'F', word: 'Fish', emoji: '🐟', sound: 'f', phonics: '/f/ like in Fish' },
    { letter: 'G', word: 'Grape', emoji: '🍇', sound: 'g', phonics: '/g/ like in Grape' },
    { letter: 'H', word: 'Hat', emoji: '🎩', sound: 'h', phonics: '/h/ like in Hat' },
    { letter: 'I', word: 'Ice cream', emoji: '🍦', sound: 'ɪ', phonics: '/ɪ/ like in Ice cream' },
    { letter: 'J', word: 'Jam', emoji: '🫙', sound: 'dʒ', phonics: '/dʒ/ like in Jam' },
    { letter: 'K', word: 'Kite', emoji: '🪁', sound: 'k', phonics: '/k/ like in Kite' },
    { letter: 'L', word: 'Lion', emoji: '🦁', sound: 'l', phonics: '/l/ like in Lion' },
    { letter: 'M', word: 'Moon', emoji: '🌙', sound: 'm', phonics: '/m/ like in Moon' },
    { letter: 'N', word: 'Nest', emoji: '🪺', sound: 'n', phonics: '/n/ like in Nest' },
    { letter: 'O', word: 'Orange', emoji: '🍊', sound: 'ɒ', phonics: '/ɒ/ like in Orange' },
    { letter: 'P', word: 'Penguin', emoji: '🐧', sound: 'p', phonics: '/p/ like in Penguin' },
    { letter: 'Q', word: 'Queen', emoji: '👸', sound: 'kw', phonics: '/kw/ like in Queen' },
    { letter: 'R', word: 'Rainbow', emoji: '🌈', sound: 'r', phonics: '/r/ like in Rainbow' },
    { letter: 'S', word: 'Sun', emoji: '☀️', sound: 's', phonics: '/s/ like in Sun' },
    { letter: 'T', word: 'Train', emoji: '🚂', sound: 't', phonics: '/t/ like in Train' },
    { letter: 'U', word: 'Umbrella', emoji: '☂️', sound: 'ʌ', phonics: '/ʌ/ like in Umbrella' },
    { letter: 'V', word: 'Violin', emoji: '🎻', sound: 'v', phonics: '/v/ like in Violin' },
    { letter: 'W', word: 'Whale', emoji: '🐋', sound: 'w', phonics: '/w/ like in Whale' },
    { letter: 'X', word: 'Xylophone', emoji: '🎵', sound: 'gz', phonics: '/gz/ like in Xylophone' },
    { letter: 'Y', word: 'Yak', emoji: '🦬', sound: 'j', phonics: '/j/ like in Yak' },
    { letter: 'Z', word: 'Zebra', emoji: '🦓', sound: 'z', phonics: '/z/ like in Zebra' }
  ],

  sightWords: {
    level1: ['I', 'a', 'and', 'the', 'to', 'is', 'in', 'it', 'of', 'you', 'he', 'was', 'for', 'on', 'are'],
    level2: ['at', 'this', 'with', 'his', 'they', 'we', 'be', 'or', 'an', 'my', 'one', 'all', 'so', 'if', 'said'],
    level3: ['have', 'from', 'not', 'do', 'had', 'her', 'but', 'what', 'were', 'when', 'which', 'their', 'she', 'how', 'there']
  },

  wordPictures: [
    { word: 'CAT', emoji: '🐱', options: ['🐱', '🐶', '🐰', '🐟'] },
    { word: 'SUN', emoji: '☀️', options: ['🌙', '⭐', '☀️', '🌈'] },
    { word: 'TREE', emoji: '🌳', options: ['🌻', '🌳', '🍀', '🌵'] },
    { word: 'FISH', emoji: '🐟', options: ['🐟', '🦅', '🐢', '🦊'] },
    { word: 'BALL', emoji: '⚽', options: ['🎈', '🍎', '⚽', '🎯'] },
    { word: 'BOAT', emoji: '⛵', options: ['✈️', '🚗', '⛵', '🚂'] },
    { word: 'STAR', emoji: '⭐', options: ['💧', '🌙', '❤️', '⭐'] },
    { word: 'FROG', emoji: '🐸', options: ['🐸', '🐝', '🦋', '🐌'] },
    { word: 'CAKE', emoji: '🎂', options: ['🍕', '🎂', '🍦', '🍪'] },
    { word: 'KITE', emoji: '🪁', options: ['☂️', '🎡', '🪁', '🎠'] }
  ],

  missingLetters: [
    { word: 'CAT', missing: 1, display: 'C_T', letter: 'A' },
    { word: 'SUN', missing: 1, display: 'S_N', letter: 'U' },
    { word: 'BIG', missing: 0, display: '_IG', letter: 'B' },
    { word: 'DOG', missing: 2, display: 'DO_', letter: 'G' },
    { word: 'RED', missing: 1, display: 'R_D', letter: 'E' },
    { word: 'HOP', missing: 0, display: '_OP', letter: 'H' },
    { word: 'JAM', missing: 2, display: 'JA_', letter: 'M' },
    { word: 'PIG', missing: 1, display: 'P_G', letter: 'I' },
    { word: 'FUN', missing: 0, display: '_UN', letter: 'F' },
    { word: 'WET', missing: 2, display: 'WE_', letter: 'T' }
  ]
};

// ============================================================
// EXTRAS CONTENT
// ============================================================
export const EXTRAS_CONTENT = {
  shapes: [
    { name: 'Circle', emoji: '⭕', description: 'Round with no corners', color: '#FF6B35' },
    { name: 'Square', emoji: '🔲', description: '4 equal sides', color: '#4ECDC4' },
    { name: 'Triangle', emoji: '🔺', description: '3 sides and 3 corners', color: '#FFD166' },
    { name: 'Rectangle', emoji: '▬', description: '4 sides, longer than tall', color: '#C77DFF' },
    { name: 'Star', emoji: '⭐', description: 'Has 5 points', color: '#FFD166' },
    { name: 'Heart', emoji: '❤️', description: 'Symbol of love', color: '#FF6B9D' },
    { name: 'Diamond', emoji: '💎', description: 'Like a square tilted', color: '#4D96FF' },
    { name: 'Oval', emoji: '🥚', description: 'Like a stretched circle', color: '#6BCB77' }
  ],

  colors: [
    { name: 'Red', hex: '#FF3B3B', emoji: '🍎', examples: ['Apple', 'Fire truck', 'Strawberry'] },
    { name: 'Blue', hex: '#3B8BFF', emoji: '🌊', examples: ['Sky', 'Ocean', 'Blueberry'] },
    { name: 'Yellow', hex: '#FFD700', emoji: '☀️', examples: ['Sun', 'Banana', 'Lemon'] },
    { name: 'Green', hex: '#4CAF50', emoji: '🍀', examples: ['Grass', 'Frog', 'Tree'] },
    { name: 'Orange', hex: '#FF8C00', emoji: '🍊', examples: ['Orange', 'Pumpkin', 'Tiger'] },
    { name: 'Purple', hex: '#9B59B6', emoji: '🍇', examples: ['Grape', 'Plum', 'Lavender'] },
    { name: 'Pink', hex: '#FF69B4', emoji: '🌸', examples: ['Cherry blossom', 'Pig', 'Flamingo'] },
    { name: 'Brown', hex: '#8B4513', emoji: '🐻', examples: ['Bear', 'Chocolate', 'Earth'] },
    { name: 'White', hex: '#F8F8F8', emoji: '☁️', examples: ['Cloud', 'Snow', 'Milk'] },
    { name: 'Black', hex: '#333333', emoji: '🐧', examples: ['Night', 'Penguin', 'Coal'] }
  ],

  animals: [
    { name: 'Lion', emoji: '🦁', sound: 'Roar!', habitat: 'Savanna', fact: 'Lions are the only cats that live in groups called prides!' },
    { name: 'Elephant', emoji: '🐘', sound: 'Trumpet!', habitat: 'Jungle', fact: 'Elephants never forget — they have amazing memories!' },
    { name: 'Penguin', emoji: '🐧', sound: 'Squawk!', habitat: 'Arctic', fact: 'Penguins are birds but they cannot fly — they swim instead!' },
    { name: 'Giraffe', emoji: '🦒', sound: 'Hmm...', habitat: 'Savanna', fact: 'Giraffes are the tallest animals on Earth!' },
    { name: 'Dolphin', emoji: '🐬', sound: 'Click-click!', habitat: 'Ocean', fact: 'Dolphins are very clever and love to play!' },
    { name: 'Butterfly', emoji: '🦋', sound: '...', habitat: 'Garden', fact: 'Butterflies taste with their feet!' },
    { name: 'Owl', emoji: '🦉', sound: 'Hoot!', habitat: 'Forest', fact: 'Owls can turn their heads almost all the way around!' },
    { name: 'Bear', emoji: '🐻', sound: 'Growl!', habitat: 'Forest', fact: 'Bears sleep all through winter — this is called hibernation!' }
  ],

  memoryPairs: [
    ['🍎', '🍊', '🍋', '🍇', '🍓', '🍒', '🥝', '🍉',
     '🍎', '🍊', '🍋', '🍇', '🍓', '🍒', '🥝', '🍉'],
    ['🐱', '🐶', '🐸', '🦁', '🐯', '🐻', '🦊', '🐼',
     '🐱', '🐶', '🐸', '🦁', '🐯', '🐻', '🦊', '🐼'],
    ['🚂', '🚗', '✈️', '⛵', '🚀', '🏎️', '🚁', '🛸',
     '🚂', '🚗', '✈️', '⛵', '🚀', '🏎️', '🚁', '🛸']
  ],

  emotionalIntelligence: [
    {
      emotion: 'Happy',
      emoji: '😊',
      color: '#FFD166',
      scenario: 'You got a gold star on your drawing!',
      response: 'It feels warm and bubbly inside. You might smile or jump with joy!'
    },
    {
      emotion: 'Sad',
      emoji: '😢',
      color: '#4D96FF',
      scenario: 'You dropped your ice cream.',
      response: 'It feels heavy. You might cry or want a hug. That\'s okay!'
    },
    {
      emotion: 'Angry',
      emoji: '😠',
      color: '#FF6B35',
      scenario: 'Someone took your favorite toy.',
      response: 'It feels hot and tight. Take 3 deep breaths and feel better!'
    },
    {
      emotion: 'Scared',
      emoji: '😨',
      color: '#9B59B6',
      scenario: 'You hear a loud thunder.',
      response: 'Your heart beats fast. Hold a teddy bear and breathe slowly.'
    },
    {
      emotion: 'Surprised',
      emoji: '😲',
      color: '#4ECDC4',
      scenario: 'Your friends throw a surprise party!',
      response: 'You feel a big jolt! Your eyes get wide and mouth opens!'
    },
    {
      emotion: 'Proud',
      emoji: '🥰',
      color: '#6BCB77',
      scenario: 'You learned to ride your bike!',
      response: 'You feel tall and shiny inside. You want to show everyone!'
    }
  ]
};

// ============================================================
// ACHIEVEMENTS
// ============================================================
export const ACHIEVEMENTS = [
  { id: 'first_star', name: 'First Star!', emoji: '⭐', desc: 'Earned your very first star', condition: 'stars >= 1' },
  { id: 'star_collector', name: 'Star Collector', emoji: '🌟', desc: 'Earned 10 stars', condition: 'stars >= 10' },
  { id: 'star_master', name: 'Star Master', emoji: '💫', desc: 'Earned 50 stars', condition: 'stars >= 50' },
  { id: 'story_fan', name: 'Story Fan', emoji: '📚', desc: 'Read your first story', condition: 'storiesRead >= 1' },
  { id: 'bookworm', name: 'Bookworm', emoji: '🐛', desc: 'Read 5 stories', condition: 'storiesRead >= 5' },
  { id: 'math_explorer', name: 'Math Explorer', emoji: '🔢', desc: 'Completed first math game', condition: 'mathGames >= 1' },
  { id: 'math_wizard', name: 'Math Wizard', emoji: '🧙', desc: 'Completed 10 math games', condition: 'mathGames >= 10' },
  { id: 'letter_learner', name: 'Letter Learner', emoji: '🔤', desc: 'Completed first letters game', condition: 'letterGames >= 1' },
  { id: 'alphabet_ace', name: 'Alphabet Ace', emoji: '🏆', desc: 'Learned all 26 letters', condition: 'lettersLearned >= 26' },
  { id: 'streak_3', name: '3-Day Streak!', emoji: '🔥', desc: 'Played 3 days in a row', condition: 'streak >= 3' },
  { id: 'streak_7', name: 'Week Warrior', emoji: '🔥🔥', desc: 'Played 7 days in a row', condition: 'streak >= 7' },
  { id: 'brave_reader', name: 'Brave Reader', emoji: '📖', desc: 'Completed Toby the Train story', condition: 'completedStory_story_001' },
  { id: 'color_wizard', name: 'Color Wizard', emoji: '🎨', desc: 'Completed colors module', condition: 'completedColors' },
  { id: 'memory_champion', name: 'Memory Champion', emoji: '🧠', desc: 'Won a memory match game', condition: 'memoryGames >= 1' }
];

// ============================================================
// DAILY CHALLENGES
// ============================================================
export const DAILY_CHALLENGES = [
  { type: 'math', title: 'Count to 5!', desc: 'Count 5 objects correctly', module: 'math', stars: 3 },
  { type: 'letters', title: 'Find the A!', desc: 'Spot the letter A in the alphabet', module: 'letters', stars: 2 },
  { type: 'stories', title: 'Read a story', desc: 'Read any story today', module: 'stories', stars: 4 },
  { type: 'extras', title: 'Name 3 colors!', desc: 'Name 3 colors correctly', module: 'extras', stars: 3 },
  { type: 'math', title: 'Add 2+2', desc: 'Solve your first addition!', module: 'math', stars: 3 },
  { type: 'letters', title: 'Spell CAT', desc: 'Find the missing letter in C_T', module: 'letters', stars: 3 },
  { type: 'extras', title: 'Match pairs!', desc: 'Play one memory match game', module: 'extras', stars: 4 }
];
