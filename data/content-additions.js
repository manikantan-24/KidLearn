/**
 * Akshara Content Additions
 * New exports to be merged into content.js
 * Extends: STORIES, ACHIEVEMENTS, DAILY_CHALLENGES
 * Adds: STORIES_EXTRA, RHYMES_CONTENT, PHONICS_CONTENT,
 *       CLOCK_CONTENT, GEOGRAPHY_CONTENT, SEASONS_CONTENT,
 *       CODING_CONTENT, STICKERS, DAILY_CHALLENGES_EXTENDED,
 *       ACHIEVEMENTS_EXTRA
 */

// ============================================================
// STORIES EXTRA (5 additional stories)
// ============================================================
export const STORIES_EXTRA = [
  {
    id: 'story_006',
    title: 'Luna the Brave Astronaut',
    emoji: '🚀',
    theme: 'space-bravery',
    ageRange: [4, 7],
    duration: 6,
    difficulty: 'beginner',
    tags: ['space', 'bravery', 'science', 'stars'],
    color: '#1A1A4E',
    moralLesson: 'Being curious and brave can take you to amazing places!',
    badge: '🚀',
    badgeName: 'Star Explorer',
    pages: [
      {
        id: 'p1',
        text: 'Luna loved to look at the stars every night from her bedroom window.',
        highlight: ['Luna', 'stars', 'night'],
        sound: 'twinkling',
        emoji: '👧🌟'
      },
      {
        id: 'p2',
        text: '"One day I will fly up there!" she told her toy rocket. "I will be a real astronaut!"',
        highlight: ['fly', 'rocket', 'astronaut'],
        sound: 'excited',
        emoji: '🚀⭐'
      },
      {
        id: 'p3',
        text: 'Luna studied hard every day. She learned about planets, gravity, and shooting stars.',
        highlight: ['studied', 'planets', 'gravity', 'stars'],
        sound: 'reading',
        emoji: '📚🪐'
      },
      {
        id: 'p4',
        text: 'The big day came! Luna put on her space suit and climbed into her shiny silver rocket.',
        highlight: ['space suit', 'rocket', 'silver'],
        sound: 'countdown',
        emoji: '👩‍🚀🚀'
      },
      {
        id: 'p5',
        text: '10… 9… 8… BLAST OFF! The rocket zoomed past the clouds and into the dark, sparkling sky!',
        highlight: ['BLAST OFF', 'clouds', 'sparkling', 'sky'],
        sound: 'rocket-launch',
        emoji: '🚀💨🌌'
      },
      {
        id: 'p6',
        text: 'Luna floated in space and saw Earth below — blue and green and beautiful, like a giant marble!',
        highlight: ['floated', 'Earth', 'blue', 'green', 'beautiful'],
        sound: 'awe',
        emoji: '🌍😮'
      },
      {
        id: 'p7',
        text: 'She waved at the moon and counted eight planets in the solar system. "Hello, neighbours!"',
        highlight: ['moon', 'eight', 'planets', 'solar system'],
        sound: 'wonder',
        emoji: '🌙🪐✋'
      },
      {
        id: 'p8',
        text: 'Back home, Luna smiled and said, "Dreams come true when you are brave enough to reach for the stars!"',
        highlight: ['Dreams', 'brave', 'stars'],
        sound: 'warm',
        emoji: '🚀🌟😊'
      }
    ],
    quiz: [
      { q: 'What did Luna want to be?', options: ['A teacher', 'An astronaut', 'A pilot', 'A sailor'], answer: 1 },
      { q: 'How many planets did Luna count?', options: ['Six', 'Seven', 'Eight', 'Nine'], answer: 2 },
      { q: 'What did Earth look like from space?', options: ['A pizza', 'A giant marble', 'A balloon', 'A pancake'], answer: 1 }
    ]
  },
  {
    id: 'story_007',
    title: 'The Little Seed',
    emoji: '🌱',
    theme: 'nature-patience',
    ageRange: [3, 6],
    duration: 5,
    difficulty: 'beginner',
    tags: ['nature', 'patience', 'growth', 'gardening'],
    color: '#4E9A3F',
    moralLesson: 'Good things grow slowly. Be patient and never give up!',
    badge: '🌻',
    badgeName: 'Green Thumb',
    pages: [
      {
        id: 'p1',
        text: 'Sam the little seed sat snug and cosy inside the cold, dark earth.',
        highlight: ['seed', 'cosy', 'dark', 'earth'],
        sound: 'quiet',
        emoji: '🌱🌍'
      },
      {
        id: 'p2',
        text: '"Will I ever grow?" Sam wondered. Everything around him was very still and quiet.',
        highlight: ['grow', 'wondered', 'quiet'],
        sound: 'whisper',
        emoji: '🌱💭'
      },
      {
        id: 'p3',
        text: 'Then one morning, warm rain came pattering down. Sam felt it soak through the soil.',
        highlight: ['warm', 'rain', 'soak', 'soil'],
        sound: 'rain',
        emoji: '🌧️💧'
      },
      {
        id: 'p4',
        text: 'The golden sun shone brightly. Sam stretched his tiny roots deeper and pushed upwards.',
        highlight: ['sun', 'roots', 'pushed', 'upwards'],
        sound: 'growing',
        emoji: '☀️🌱'
      },
      {
        id: 'p5',
        text: 'A small green shoot poked through the soil. "Hello, world!" said Sam joyfully.',
        highlight: ['green', 'shoot', 'soil', 'Hello'],
        sound: 'wonder',
        emoji: '🌿👋'
      },
      {
        id: 'p6',
        text: 'Days went by. Sam grew taller and taller, drinking rain and soaking up sunshine.',
        highlight: ['taller', 'rain', 'sunshine'],
        sound: 'cheerful',
        emoji: '🌿☀️'
      },
      {
        id: 'p7',
        text: 'Then one bright morning, a beautiful golden flower burst open on top of Sam\'s tall green stem!',
        highlight: ['beautiful', 'golden', 'flower', 'burst'],
        sound: 'celebration',
        emoji: '🌻✨'
      },
      {
        id: 'p8',
        text: 'Bees hummed, butterflies danced, and children clapped. Patient little Sam had become the most wonderful sunflower!',
        highlight: ['Patient', 'wonderful', 'sunflower'],
        sound: 'happy',
        emoji: '🌻🦋🐝'
      }
    ],
    quiz: [
      { q: 'Where did Sam the seed start?', options: ['In a pot', 'In the dark earth', 'In a glass of water', 'In a bag'], answer: 1 },
      { q: 'What helped Sam grow?', options: ['Snow and wind', 'Rain and sunshine', 'Ice and darkness', 'Wind and clouds'], answer: 1 },
      { q: 'What did Sam become?', options: ['A tree', 'A cactus', 'A sunflower', 'A mushroom'], answer: 2 }
    ]
  },
  {
    id: 'story_008',
    title: 'Zara Learns to Share',
    emoji: '🤝',
    theme: 'sharing-kindness',
    ageRange: [3, 6],
    duration: 5,
    difficulty: 'beginner',
    tags: ['sharing', 'kindness', 'friends', 'feelings'],
    color: '#FF6B9D',
    moralLesson: 'Sharing makes everyone happier, including you!',
    badge: '🤝',
    badgeName: 'Sharing Star',
    pages: [
      {
        id: 'p1',
        text: 'Zara had the most amazing toy box in the whole street. It was full of wonderful things!',
        highlight: ['amazing', 'toy box', 'wonderful'],
        sound: 'excited',
        emoji: '🧸🎁'
      },
      {
        id: 'p2',
        text: 'But Zara kept all her toys to herself. "These are MINE!" she said whenever anyone came close.',
        highlight: ['MINE', 'kept', 'herself'],
        sound: 'stubborn',
        emoji: '🧸😤'
      },
      {
        id: 'p3',
        text: 'One day, her best friend Kai came to play. He had no toys at all — his eyes looked sad.',
        highlight: ['best friend', 'Kai', 'sad'],
        sound: 'sad',
        emoji: '👦😢'
      },
      {
        id: 'p4',
        text: 'Zara watched Kai sit alone in the corner. Something inside her felt uncomfortable and heavy.',
        highlight: ['alone', 'uncomfortable', 'heavy'],
        sound: 'thoughtful',
        emoji: '👧💭'
      },
      {
        id: 'p5',
        text: 'Very slowly, she picked up her favourite blue toy car and walked over to Kai.',
        highlight: ['favourite', 'blue', 'toy car', 'walked over'],
        sound: 'gentle',
        emoji: '🚗💙'
      },
      {
        id: 'p6',
        text: '"Would you like to play with this?" she asked quietly. Kai\'s face broke into a huge smile!',
        highlight: ['play', 'smile'],
        sound: 'warm',
        emoji: '🤝😁'
      },
      {
        id: 'p7',
        text: 'Together they made roads, built garages, and raced cars around the room. It was SO much fun!',
        highlight: ['Together', 'roads', 'garages', 'raced', 'fun'],
        sound: 'laughter',
        emoji: '🚗🏁😄'
      },
      {
        id: 'p8',
        text: 'Zara discovered that sharing her toys made them twice as fun. And now she had the best playmate ever!',
        highlight: ['sharing', 'twice', 'best', 'playmate'],
        sound: 'happy',
        emoji: '🤝🌟💕'
      }
    ],
    quiz: [
      { q: 'What did Zara keep all to herself?', options: ['Her sweets', 'Her toys', 'Her books', 'Her clothes'], answer: 1 },
      { q: 'What was the name of Zara\'s friend?', options: ['Leo', 'Maya', 'Kai', 'Sam'], answer: 2 },
      { q: 'How did sharing make Zara feel?', options: ['Sad and lonely', 'Angry and upset', 'Happy and glad', 'Tired and bored'], answer: 2 }
    ]
  },
  {
    id: 'story_009',
    title: 'Ollie the Octopus',
    emoji: '🐙',
    theme: 'ocean-counting',
    ageRange: [3, 6],
    duration: 5,
    difficulty: 'beginner',
    tags: ['ocean', 'counting', 'uniqueness', 'friendship'],
    color: '#9B59B6',
    moralLesson: 'What makes you different makes you special!',
    badge: '🐙',
    badgeName: 'Ocean Champion',
    pages: [
      {
        id: 'p1',
        text: 'Deep beneath the sparkling blue ocean lived Ollie the Octopus, who had eight wiggly arms.',
        highlight: ['ocean', 'Ollie', 'Octopus', 'eight', 'arms'],
        sound: 'ocean',
        emoji: '🐙🌊'
      },
      {
        id: 'p2',
        text: '"ONE arm waves hello!" Ollie called, waving cheerfully at a passing starfish.',
        highlight: ['ONE', 'arm', 'hello', 'starfish'],
        sound: 'splash',
        emoji: '1️⃣🌟'
      },
      {
        id: 'p3',
        text: '"TWO arms carry my lunch!" He picked up two shells full of seaweed salad.',
        highlight: ['TWO', 'arms', 'lunch', 'shells'],
        sound: 'munch',
        emoji: '2️⃣🐚'
      },
      {
        id: 'p4',
        text: '"THREE arms paint pictures on the coral reef!" Ollie swirled colours with three tentacles.',
        highlight: ['THREE', 'arms', 'paint', 'coral'],
        sound: 'swish',
        emoji: '3️⃣🎨'
      },
      {
        id: 'p5',
        text: '"FOUR arms hug my four best friends!" Ollie wrapped himself around a crab, a clam, a fish, and a shrimp.',
        highlight: ['FOUR', 'arms', 'hug', 'friends'],
        sound: 'happy',
        emoji: '4️⃣🦀🐟'
      },
      {
        id: 'p6',
        text: 'Some sea creatures laughed. "Ollie, you have too many arms!" But Ollie just smiled.',
        highlight: ['laughed', 'too many', 'smiled'],
        sound: 'gentle',
        emoji: '🐙😊'
      },
      {
        id: 'p7',
        text: 'Then a little crab got stuck in some seaweed. Ollie used all EIGHT arms and freed him instantly!',
        highlight: ['stuck', 'EIGHT', 'arms', 'freed'],
        sound: 'heroic',
        emoji: '🐙💪🦀'
      },
      {
        id: 'p8',
        text: '"Eight arms are the best!" cheered everyone. Ollie learned that being different is your superpower!',
        highlight: ['Eight', 'best', 'different', 'superpower'],
        sound: 'celebration',
        emoji: '🐙⭐🎉'
      }
    ],
    quiz: [
      { q: 'How many arms does Ollie have?', options: ['Four', 'Six', 'Eight', 'Ten'], answer: 2 },
      { q: 'Who did Ollie rescue?', options: ['A little fish', 'A little crab', 'A little turtle', 'A little shrimp'], answer: 1 },
      { q: 'What did Ollie learn?', options: ['Swimming is hard', 'Counting is fun', 'Being different is your superpower', 'The ocean is deep'], answer: 2 }
    ]
  },
  {
    id: 'story_010',
    title: 'The Rainbow Dragon',
    emoji: '🐉',
    theme: 'colours-acceptance',
    ageRange: [4, 7],
    duration: 6,
    difficulty: 'beginner',
    tags: ['colours', 'acceptance', 'friendship', 'kindness'],
    color: '#FF6B35',
    moralLesson: 'Our differences are what make the world colourful and wonderful!',
    badge: '🌈',
    badgeName: 'Rainbow Friend',
    pages: [
      {
        id: 'p1',
        text: 'In a land of grey mountains lived a very unusual dragon. His scales were every colour of the rainbow!',
        highlight: ['grey', 'dragon', 'unusual', 'rainbow'],
        sound: 'magic',
        emoji: '🐉🌈'
      },
      {
        id: 'p2',
        text: 'The other dragons were all plain grey. They stared at the Rainbow Dragon and would not play with him.',
        highlight: ['plain', 'grey', 'stared', 'would not play'],
        sound: 'sad',
        emoji: '🐉😔'
      },
      {
        id: 'p3',
        text: '"Why are you so many colours?" they asked. "It looks very strange!" Rainbow Dragon felt lonely.',
        highlight: ['colours', 'strange', 'lonely'],
        sound: 'quiet',
        emoji: '😢🌈'
      },
      {
        id: 'p4',
        text: 'One stormy night, dark clouds covered the mountain. Everyone hid inside their cold grey caves.',
        highlight: ['stormy', 'dark', 'clouds', 'hid'],
        sound: 'thunder',
        emoji: '⛈️🏔️'
      },
      {
        id: 'p5',
        text: 'Rainbow Dragon stepped outside. He took a deep breath — and breathed out a brilliant arc of colours!',
        highlight: ['stepped', 'breath', 'brilliant', 'colours'],
        sound: 'magical-breath',
        emoji: '🐉🌈✨'
      },
      {
        id: 'p6',
        text: 'The colours lit up the sky — red, orange, yellow, green, blue, and purple! The mountain glowed with warmth.',
        highlight: ['red', 'orange', 'yellow', 'green', 'blue', 'purple', 'glowed'],
        sound: 'wonder',
        emoji: '🌈🏔️💛'
      },
      {
        id: 'p7',
        text: 'The grey dragons crept out of their caves. Their eyes went wide with wonder and delight.',
        highlight: ['wonder', 'delight', 'crept'],
        sound: 'awe',
        emoji: '🐉👀'
      },
      {
        id: 'p8',
        text: '"We are sorry we were unkind," they said. "Your colours are the most beautiful thing we have ever seen!"',
        highlight: ['sorry', 'unkind', 'beautiful'],
        sound: 'warm',
        emoji: '🐉🤝🌈'
      }
    ],
    quiz: [
      { q: 'What was special about the Rainbow Dragon?', options: ['He was very big', 'He could fly very fast', 'His scales were every colour of the rainbow', 'He breathed fire'], answer: 2 },
      { q: 'What did Rainbow Dragon breathe out?', options: ['Smoke', 'Ice', 'A brilliant arc of colours', 'Hot air'], answer: 2 },
      { q: 'What did the other dragons say at the end?', options: ['They were still unkind', 'They said sorry and admired his colours', 'They flew away', 'They painted themselves'], answer: 1 }
    ]
  }
];

// ============================================================
// RHYMES CONTENT
// ============================================================
export const RHYMES_CONTENT = [
  {
    id: 'rhyme_001',
    title: 'Twinkle Twinkle Little Star',
    emoji: '⭐',
    theme: 'star',
    lines: [
      { text: 'Twinkle, twinkle, little star,', highlight: ['Twinkle', 'star'] },
      { text: 'How I wonder what you are!', highlight: ['wonder'] },
      { text: 'Up above the world so high,', highlight: ['high'] },
      { text: 'Like a diamond in the sky.', highlight: ['diamond', 'sky'] },
      { text: 'Twinkle, twinkle, little star,', highlight: ['Twinkle', 'star'] },
      { text: 'How I wonder what you are!', highlight: ['wonder'] }
    ]
  },
  {
    id: 'rhyme_002',
    title: 'Humpty Dumpty',
    emoji: '🥚',
    theme: 'wall',
    lines: [
      { text: 'Humpty Dumpty sat on a wall,', highlight: ['Humpty Dumpty', 'wall'] },
      { text: 'Humpty Dumpty had a great fall.', highlight: ['great fall'] },
      { text: 'All the king\'s horses and all the king\'s men,', highlight: ['king\'s horses', 'king\'s men'] },
      { text: 'Couldn\'t put Humpty together again.', highlight: ['together'] }
    ]
  },
  {
    id: 'rhyme_003',
    title: 'Jack and Jill',
    emoji: '⛰️',
    theme: 'hill',
    lines: [
      { text: 'Jack and Jill went up the hill,', highlight: ['Jack', 'Jill', 'hill'] },
      { text: 'To fetch a pail of water.', highlight: ['pail', 'water'] },
      { text: 'Jack fell down and broke his crown,', highlight: ['fell down', 'crown'] },
      { text: 'And Jill came tumbling after.', highlight: ['tumbling'] }
    ]
  },
  {
    id: 'rhyme_004',
    title: 'Baa Baa Black Sheep',
    emoji: '🐑',
    theme: 'farm',
    lines: [
      { text: 'Baa baa black sheep, have you any wool?', highlight: ['Baa baa', 'black sheep', 'wool'] },
      { text: 'Yes sir, yes sir, three bags full!', highlight: ['three bags'] },
      { text: 'One for the master, one for the dame,', highlight: ['master', 'dame'] },
      { text: 'And one for the little girl who lives down the lane.', highlight: ['little girl', 'lane'] }
    ]
  },
  {
    id: 'rhyme_005',
    title: 'Mary Had a Little Lamb',
    emoji: '🐏',
    theme: 'farm',
    lines: [
      { text: 'Mary had a little lamb,', highlight: ['Mary', 'lamb'] },
      { text: 'Its fleece was white as snow.', highlight: ['fleece', 'white', 'snow'] },
      { text: 'And everywhere that Mary went,', highlight: ['Mary'] },
      { text: 'The lamb was sure to go.', highlight: ['lamb'] },
      { text: 'It followed her to school one day,', highlight: ['school'] },
      { text: 'Which was against the rules.', highlight: ['rules'] },
      { text: 'It made the children laugh and play,', highlight: ['laugh', 'play'] },
      { text: 'To see a lamb at school!', highlight: ['lamb', 'school'] }
    ]
  },
  {
    id: 'rhyme_006',
    title: 'Incy Wincy Spider',
    emoji: '🕷️',
    theme: 'spider',
    lines: [
      { text: 'Incy Wincy spider climbed up the water spout.', highlight: ['Incy Wincy', 'spider', 'spout'] },
      { text: 'Down came the rain and washed the spider out.', highlight: ['rain', 'washed'] },
      { text: 'Out came the sunshine and dried up all the rain.', highlight: ['sunshine', 'dried'] },
      { text: 'And Incy Wincy spider climbed up the spout again!', highlight: ['climbed', 'again'] }
    ]
  }
];

// ============================================================
// PHONICS CONTENT
// ============================================================
export const PHONICS_CONTENT = {
  blends: [
    { start: 'C', end: 'AT', word: 'CAT', emoji: '🐱' },
    { start: 'D', end: 'OG', word: 'DOG', emoji: '🐶' },
    { start: 'S', end: 'UN', word: 'SUN', emoji: '☀️' },
    { start: 'B', end: 'IG', word: 'BIG', emoji: '🐘' },
    { start: 'H', end: 'OP', word: 'HOP', emoji: '🐸' },
    { start: 'R', end: 'UN', word: 'RUN', emoji: '🏃' },
    { start: 'M', end: 'AP', word: 'MAP', emoji: '🗺️' },
    { start: 'B', end: 'ED', word: 'BED', emoji: '🛏️' },
    { start: 'C', end: 'UP', word: 'CUP', emoji: '☕' },
    { start: 'F', end: 'AN', word: 'FAN', emoji: '🌀' },
    { start: 'P', end: 'IG', word: 'PIG', emoji: '🐷' },
    { start: 'J', end: 'ET', word: 'JET', emoji: '✈️' }
  ]
};

// ============================================================
// CLOCK CONTENT
// ============================================================
export const CLOCK_CONTENT = {
  problems: [
    { hours: 1, minutes: 0, display: '1 o\'clock', emoji: '🌅' },
    { hours: 2, minutes: 30, display: 'half past 2', emoji: '🐦' },
    { hours: 3, minutes: 0, display: '3 o\'clock', emoji: '🌞' },
    { hours: 4, minutes: 30, display: 'half past 4', emoji: '🍎' },
    { hours: 5, minutes: 0, display: '5 o\'clock', emoji: '🏫' },
    { hours: 6, minutes: 30, display: 'half past 6', emoji: '🍽️' },
    { hours: 7, minutes: 0, display: '7 o\'clock', emoji: '🛁' },
    { hours: 8, minutes: 30, display: 'half past 8', emoji: '🌙' },
    { hours: 9, minutes: 0, display: '9 o\'clock', emoji: '😴' },
    { hours: 10, minutes: 30, display: 'half past 10', emoji: '☕' },
    { hours: 11, minutes: 0, display: '11 o\'clock', emoji: '🌤️' },
    { hours: 12, minutes: 30, display: 'half past 12', emoji: '🥪' }
  ]
};

// ============================================================
// GEOGRAPHY CONTENT
// ============================================================
export const GEOGRAPHY_CONTENT = {
  continents: [
    {
      name: 'Africa',
      emoji: '🌍',
      color: '#FFD166',
      fact: 'Africa is home to the world\'s largest desert, the Sahara!',
      animals: ['🦁', '🐘', '🦒', '🦓', '🐆']
    },
    {
      name: 'Asia',
      emoji: '🌏',
      color: '#FF6B35',
      fact: 'Asia is the biggest continent in the whole world!',
      animals: ['🐯', '🐼', '🦚', '🐒', '🦏']
    },
    {
      name: 'Europe',
      emoji: '🏰',
      color: '#4D96FF',
      fact: 'Europe has many beautiful castles and ancient buildings!',
      animals: ['🦊', '🐺', '🦔', '🦅', '🐻']
    },
    {
      name: 'North America',
      emoji: '🗽',
      color: '#6BCB77',
      fact: 'North America has the Grand Canyon — a giant hole in the ground!',
      animals: ['🦅', '🐻', '🦌', '🐊', '🦬']
    },
    {
      name: 'South America',
      emoji: '🌿',
      color: '#C77DFF',
      fact: 'South America has the Amazon Rainforest, home to millions of animals!',
      animals: ['🦜', '🐍', '🐸', '🦥', '🐆']
    },
    {
      name: 'Australia',
      emoji: '🦘',
      color: '#FF9F1C',
      fact: 'Australia is the only continent that is also a country!',
      animals: ['🦘', '🐨', '🦙', '🐊', '🦆']
    },
    {
      name: 'Antarctica',
      emoji: '🧊',
      color: '#ADE8F4',
      fact: 'Antarctica is the coldest and windiest place on Earth!',
      animals: ['🐧', '🦭', '🐳', '🐟', '🦑']
    }
  ],
  countries: [
    { name: 'United Kingdom', flag: '🇬🇧', continent: 'Europe', capital: 'London', food: '🍞', animal: '🦁' },
    { name: 'France', flag: '🇫🇷', continent: 'Europe', capital: 'Paris', food: '🥐', animal: '🐓' },
    { name: 'Japan', flag: '🇯🇵', continent: 'Asia', capital: 'Tokyo', food: '🍣', animal: '🦊' },
    { name: 'India', flag: '🇮🇳', continent: 'Asia', capital: 'New Delhi', food: '🍛', animal: '🐯' },
    { name: 'China', flag: '🇨🇳', continent: 'Asia', capital: 'Beijing', food: '🥟', animal: '🐼' },
    { name: 'Brazil', flag: '🇧🇷', continent: 'South America', capital: 'Brasília', food: '🫘', animal: '🦜' },
    { name: 'USA', flag: '🇺🇸', continent: 'North America', capital: 'Washington D.C.', food: '🍔', animal: '🦅' },
    { name: 'Australia', flag: '🇦🇺', continent: 'Australia', capital: 'Canberra', food: '🥧', animal: '🦘' },
    { name: 'Egypt', flag: '🇪🇬', continent: 'Africa', capital: 'Cairo', food: '🧆', animal: '🐪' },
    { name: 'South Africa', flag: '🇿🇦', continent: 'Africa', capital: 'Pretoria', food: '🥩', animal: '🦓' },
    { name: 'Canada', flag: '🇨🇦', continent: 'North America', capital: 'Ottawa', food: '🍁', animal: '🦌' },
    { name: 'Italy', flag: '🇮🇹', continent: 'Europe', capital: 'Rome', food: '🍕', animal: '🐺' }
  ]
};

// ============================================================
// SEASONS CONTENT
// ============================================================
export const SEASONS_CONTENT = {
  seasons: [
    {
      name: 'Spring',
      emoji: '🌸',
      color: '#FFB7C5',
      months: ['March', 'April', 'May'],
      activities: ['Plant seeds', 'Fly kites', 'Spot flowers', 'Go on a nature walk'],
      clothes: ['Light jacket', 'Boots', 'Raincoat'],
      animals: ['🐣', '🦋', '🐝', '🐛'],
      fact: 'In spring, baby animals are born and flowers start to bloom!'
    },
    {
      name: 'Summer',
      emoji: '☀️',
      color: '#FFD166',
      months: ['June', 'July', 'August'],
      activities: ['Swim', 'Play at the beach', 'Have a picnic', 'Play outside'],
      clothes: ['T-shirt', 'Shorts', 'Sunhat', 'Sunglasses'],
      animals: ['🐝', '🦋', '🦎', '🐠'],
      fact: 'Summer is the hottest season. The days are long and sunny!'
    },
    {
      name: 'Autumn',
      emoji: '🍂',
      color: '#FF6B35',
      months: ['September', 'October', 'November'],
      activities: ['Jump in leaves', 'Pick apples', 'Carve pumpkins', 'Spot conkers'],
      clothes: ['Jumper', 'Scarf', 'Wellies'],
      animals: ['🦔', '🦌', '🐿️', '🦉'],
      fact: 'In autumn, leaves turn red and orange and fall from the trees!'
    },
    {
      name: 'Winter',
      emoji: '❄️',
      color: '#ADE8F4',
      months: ['December', 'January', 'February'],
      activities: ['Build a snowman', 'Ice skating', 'Drink hot chocolate', 'Stay cosy indoors'],
      clothes: ['Coat', 'Hat', 'Gloves', 'Scarf', 'Boots'],
      animals: ['🐧', '🦉', '🦊', '🐻'],
      fact: 'Winter is the coldest season. Some animals hibernate to stay warm!'
    }
  ],
  weather: [
    { name: 'Sunny', emoji: '☀️', description: 'The sun is shining and it\'s bright outside!', clothes: '👕' },
    { name: 'Rainy', emoji: '🌧️', description: 'Water falls from the clouds — splash splash!', clothes: '🧥' },
    { name: 'Cloudy', emoji: '☁️', description: 'Big fluffy clouds cover the sky today.', clothes: '👔' },
    { name: 'Windy', emoji: '💨', description: 'The wind blows leaves and makes kites fly!', clothes: '🧣' },
    { name: 'Snowy', emoji: '❄️', description: 'White snowflakes fall softly from the sky.', clothes: '🧤' },
    { name: 'Stormy', emoji: '⛈️', description: 'Thunder roars and lightning flashes in the sky!', clothes: '☂️' },
    { name: 'Foggy', emoji: '🌫️', description: 'A misty fog makes everything look soft and hazy.', clothes: '🧥' },
    { name: 'Rainbow', emoji: '🌈', description: 'After the rain, a beautiful rainbow appears!', clothes: '👕' }
  ]
};

// ============================================================
// CODING CONTENT
// ============================================================
export const CODING_CONTENT = {
  puzzles: [
    {
      id: 'code_001',
      title: 'Straight Ahead!',
      grid: 4,
      start: { x: 0, y: 0 },
      end: { x: 3, y: 0 },
      obstacles: [],
      solution: ['right', 'right', 'right'],
      maxSteps: 3,
      emoji: { train: '🚂', goal: '🏠', obstacle: '🌲' }
    },
    {
      id: 'code_002',
      title: 'Turn the Corner',
      grid: 4,
      start: { x: 0, y: 0 },
      end: { x: 2, y: 2 },
      obstacles: [],
      solution: ['right', 'right', 'down', 'down'],
      maxSteps: 4,
      emoji: { train: '🚂', goal: '🏠', obstacle: '🌲' }
    },
    {
      id: 'code_003',
      title: 'Go Around the Tree',
      grid: 4,
      start: { x: 0, y: 1 },
      end: { x: 3, y: 1 },
      obstacles: [{ x: 1, y: 1 }],
      solution: ['down', 'right', 'right', 'right', 'up'],
      maxSteps: 5,
      emoji: { train: '🚂', goal: '🏠', obstacle: '🌲' }
    },
    {
      id: 'code_004',
      title: 'The Long Road',
      grid: 4,
      start: { x: 0, y: 3 },
      end: { x: 3, y: 0 },
      obstacles: [],
      solution: ['right', 'right', 'right', 'up', 'up', 'up'],
      maxSteps: 6,
      emoji: { train: '🚂', goal: '🏠', obstacle: '🌲' }
    },
    {
      id: 'code_005',
      title: 'Zigzag Trail',
      grid: 4,
      start: { x: 0, y: 0 },
      end: { x: 2, y: 3 },
      obstacles: [{ x: 1, y: 0 }, { x: 1, y: 2 }],
      solution: ['down', 'right', 'down', 'right', 'down'],
      maxSteps: 5,
      emoji: { train: '🚂', goal: '🏠', obstacle: '🌲' }
    },
    {
      id: 'code_006',
      title: 'Step Down',
      grid: 4,
      start: { x: 0, y: 0 },
      end: { x: 0, y: 3 },
      obstacles: [],
      solution: ['down', 'down', 'down'],
      maxSteps: 3,
      emoji: { train: '🚂', goal: '🏠', obstacle: '🌲' }
    },
    {
      id: 'code_007',
      title: 'Forest Path',
      grid: 4,
      start: { x: 0, y: 2 },
      end: { x: 3, y: 0 },
      obstacles: [{ x: 1, y: 2 }, { x: 2, y: 1 }],
      solution: ['down', 'right', 'right', 'up', 'up', 'up', 'right'],
      maxSteps: 7,
      emoji: { train: '🚂', goal: '🏠', obstacle: '🌲' }
    },
    {
      id: 'code_008',
      title: 'Snake Route',
      grid: 4,
      start: { x: 0, y: 0 },
      end: { x: 3, y: 2 },
      obstacles: [{ x: 3, y: 0 }, { x: 0, y: 2 }],
      solution: ['right', 'right', 'down', 'right', 'down'],
      maxSteps: 5,
      emoji: { train: '🚂', goal: '🏠', obstacle: '🌲' }
    },
    {
      id: 'code_009',
      title: 'Over the Hill',
      grid: 5,
      start: { x: 0, y: 4 },
      end: { x: 4, y: 0 },
      obstacles: [{ x: 2, y: 2 }],
      solution: ['right', 'right', 'up', 'up', 'up', 'up', 'right', 'right'],
      maxSteps: 8,
      emoji: { train: '🚂', goal: '🏠', obstacle: '🌲' }
    },
    {
      id: 'code_010',
      title: 'Grand Adventure',
      grid: 5,
      start: { x: 0, y: 0 },
      end: { x: 4, y: 4 },
      obstacles: [{ x: 2, y: 0 }, { x: 2, y: 2 }, { x: 4, y: 2 }],
      solution: ['right', 'down', 'right', 'down', 'right', 'right', 'down', 'down'],
      maxSteps: 8,
      emoji: { train: '🚂', goal: '🏠', obstacle: '🌲' }
    }
  ]
};

// ============================================================
// STICKERS
// ============================================================
export const STICKERS = [
  { id: 'sticker_01', emoji: '⭐', name: 'First Star', condition: 'stars >= 1', category: 'special' },
  { id: 'sticker_02', emoji: '🌟', name: 'Shining Star', condition: 'stars >= 5', category: 'special' },
  { id: 'sticker_03', emoji: '🍎', name: 'Apple Learner', condition: 'mathGames >= 1', category: 'math' },
  { id: 'sticker_04', emoji: '🔢', name: 'Number Fan', condition: 'mathGames >= 3', category: 'math' },
  { id: 'sticker_05', emoji: '🧮', name: 'Count Master', condition: 'mathGames >= 5', category: 'math' },
  { id: 'sticker_06', emoji: '🔤', name: 'Letter Pal', condition: 'letterGames >= 1', category: 'letters' },
  { id: 'sticker_07', emoji: '📝', name: 'Word Builder', condition: 'letterGames >= 3', category: 'letters' },
  { id: 'sticker_08', emoji: '📚', name: 'Story Starter', condition: 'storiesRead >= 1', category: 'stories' },
  { id: 'sticker_09', emoji: '🐛', name: 'Bookworm', condition: 'storiesRead >= 3', category: 'stories' },
  { id: 'sticker_10', emoji: '🌈', name: 'Rainbow Reader', condition: 'storiesRead >= 5', category: 'stories' },
  { id: 'sticker_11', emoji: '🗺️', name: 'Explorer', condition: 'geographyGames >= 1', category: 'explore' },
  { id: 'sticker_12', emoji: '🌍', name: 'World Traveller', condition: 'geographyGames >= 3', category: 'explore' },
  { id: 'sticker_13', emoji: '🌸', name: 'Season Spotter', condition: 'seasonsGames >= 1', category: 'explore' },
  { id: 'sticker_14', emoji: '🚂', name: 'Code Conductor', condition: 'codingGames >= 1', category: 'explore' },
  { id: 'sticker_15', emoji: '⏰', name: 'Tick Tock', condition: 'clockGames >= 1', category: 'math' },
  { id: 'sticker_16', emoji: '🎵', name: 'Rhyme Time', condition: 'rhymesRead >= 1', category: 'letters' },
  { id: 'sticker_17', emoji: '🔊', name: 'Phonics Friend', condition: 'phonicsGames >= 1', category: 'letters' },
  { id: 'sticker_18', emoji: '🔥', name: 'On a Streak', condition: 'streak >= 2', category: 'special' },
  { id: 'sticker_19', emoji: '🤝', name: 'Team Player', condition: 'twoPlayerGames >= 1', category: 'special' },
  { id: 'sticker_20', emoji: '🏆', name: 'Super Learner', condition: 'stars >= 20', category: 'special' }
];

// ============================================================
// DAILY CHALLENGES EXTENDED (14 entries — 2-week cycle)
// ============================================================
export const DAILY_CHALLENGES_EXTENDED = [
  { type: 'math', title: 'Count to 10!', desc: 'Count 10 objects correctly', module: 'math', stars: 3 },
  { type: 'letters', title: 'Find the B!', desc: 'Spot the letter B in the alphabet', module: 'letters', stars: 2 },
  { type: 'stories', title: 'Brave Astronaut', desc: 'Read the story of Luna the Astronaut', module: 'stories', stars: 4 },
  { type: 'tracing', title: 'Trace the Letter!', desc: 'Trace 3 letters perfectly', module: 'tracing', stars: 3 },
  { type: 'clock', title: 'What Time Is It?', desc: 'Read 3 o\'clock correctly on the clock', module: 'clock', stars: 3 },
  { type: 'coding', title: 'Drive the Train!', desc: 'Complete coding puzzle 1: Straight Ahead', module: 'coding', stars: 4 },
  { type: 'geography', title: 'Find a Continent!', desc: 'Name one continent and one animal that lives there', module: 'geography', stars: 3 },
  { type: 'seasons', title: 'Spot the Season!', desc: 'Match a weather card to the correct season', module: 'seasons', stars: 3 },
  { type: 'math', title: 'Add Up!', desc: 'Solve 3 addition problems correctly', module: 'math', stars: 3 },
  { type: 'letters', title: 'Missing Letter!', desc: 'Find the missing letter in a word puzzle', module: 'letters', stars: 3 },
  { type: 'twoplayer', title: 'Play Together!', desc: 'Complete one two-player game with a friend', module: 'twoplayer', stars: 4 },
  { type: 'stories', title: 'Little Seed', desc: 'Read the story of The Little Seed', module: 'stories', stars: 4 },
  { type: 'extras', title: 'Memory Master!', desc: 'Match all pairs in a memory card game', module: 'extras', stars: 4 },
  { type: 'coding', title: 'Turn the Corner!', desc: 'Complete coding puzzle 2: Turn the Corner', module: 'coding', stars: 4 }
];

// ============================================================
// ACHIEVEMENTS EXTRA (8 new achievements for new modules)
// ============================================================
export const ACHIEVEMENTS_EXTRA = [
  {
    id: 'tracing_star',
    name: 'Tracing Star',
    emoji: '✏️',
    desc: 'Completed your first letter tracing game',
    condition: 'tracingGames >= 1'
  },
  {
    id: 'clock_watcher',
    name: 'Clock Watcher',
    emoji: '⏰',
    desc: 'Read the time correctly 5 times',
    condition: 'clockGames >= 5'
  },
  {
    id: 'world_explorer',
    name: 'World Explorer',
    emoji: '🌍',
    desc: 'Explored all 7 continents',
    condition: 'geographyGames >= 7'
  },
  {
    id: 'season_expert',
    name: 'Season Expert',
    emoji: '🍂',
    desc: 'Learned about all 4 seasons',
    condition: 'seasonsGames >= 4'
  },
  {
    id: 'coder_kid',
    name: 'Coder Kid',
    emoji: '🚂',
    desc: 'Completed 5 coding puzzles',
    condition: 'codingGames >= 5'
  },
  {
    id: 'team_champion',
    name: 'Team Champion',
    emoji: '🤝',
    desc: 'Won a two-player game',
    condition: 'twoPlayerGames >= 1'
  },
  {
    id: 'rhyme_master',
    name: 'Rhyme Master',
    emoji: '🎵',
    desc: 'Read all 6 nursery rhymes',
    condition: 'rhymesRead >= 6'
  },
  {
    id: 'phonics_pro',
    name: 'Phonics Pro',
    emoji: '🔊',
    desc: 'Blended 12 words in the phonics game',
    condition: 'phonicsGames >= 12'
  }
];
