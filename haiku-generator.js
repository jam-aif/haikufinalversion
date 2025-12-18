// Pure JavaScript Haiku Generator
// Rule-based approach with word pools for different themes

const HaikuGenerator = {
    // Word pools organized by nature elements
    natureWords: {
        spring: [
            'cherry blossoms', 'morning dew', 'gentle breeze', 'budding leaves', 'soft rain',
            'robin song', 'warm sunshine', 'fresh grass', 'blooming flowers', 'clear streams'
        ],
        summer: [
            'bright sunlight', 'cicada song', 'cool water', 'green meadow', 'warm wind',
            'fireflies dance', 'long days', 'golden wheat', 'thunder clouds', 'beach waves'
        ],
        autumn: [
            'falling leaves', 'harvest moon', 'crisp air', 'golden fields', 'quiet mist',
            'bare branches', 'red maples', 'cool nights', 'apple orchards', 'geese flying'
        ],
        winter: [
            'snow falling', 'bare branches', 'frozen lake', 'cold wind', 'silent night',
            'icicles hang', 'frost covers', 'white fields', 'winter stars', 'footprints'
        ],
        ocean: [
            'rolling waves', 'salty breeze', 'seashells', 'deep blue', 'foamy surf',
            'lighthouse beam', 'gulls calling', 'sandy shore', 'coral reef', 'tidal pools'
        ],
        mountain: [
            'tall peaks', 'rocky path', 'clear sky', 'eagle soaring', 'pine trees',
            'morning mist', 'stone cliffs', 'valley below', 'mountain stream', 'snow caps'
        ],
        forest: [
            'ancient trees', 'morning light', 'woodland path', 'rustling leaves', 'bird song',
            'moss covered', 'deer grazing', 'sunbeams filter', 'fern fronds', 'owl hoots'
        ]
    },

    // Mood-based actions and descriptors
    moodWords: {
        peaceful: [
            'gently flows', 'whispers soft', 'rests in stillness', 'dances light', 'breathes calm',
            'settles quiet', 'moves serene', 'finds peace', 'sleeps sound', 'reflects deep'
        ],
        melancholy: [
            'drifts away', 'fades slowly', 'weeps silent', 'mourns the past', 'sighs deep',
            'remembers lost', 'grieves alone', 'shadows fall', 'tears like rain', 'heart aches'
        ],
        joyful: [
            'leaps with joy', 'sings bright', 'celebrates life', 'shines brilliant', 'laughs free',
            'dances wild', 'sparkles gold', 'rings clear', 'blooms radiant', 'soars high'
        ],
        contemplative: [
            'ponders deep', 'reflects quiet', 'seeks wisdom', 'questions all', 'thinks long',
            'meditates still', 'searches truth', 'weighs choices', 'considers fate', 'explores mind'
        ],
        mysterious: [
            'hides secrets', 'veils truth', 'whispers ancient', 'conceals deep', 'shadows dance',
            'reveals slow', 'masks meaning', 'speaks riddles', 'keeps silent', 'guards mysteries'
        ]
    },

    // Connecting words and phrases
    connectors: ['through', 'beneath', 'within', 'beyond', 'amid', 'along', 'across', 'under'],

    // Ending phrases that work well for haikus
    endings: [
        'peace fills the heart', 'time stands still here', 'silence speaks truth',
        'beauty remains', 'moments pass by', 'life flows onward',
        'dreams take their flight', 'hope lights the way', 'love finds its home',
        'wisdom grows deep', 'joy breaks through clouds', 'grace touches earth'
    ],

    // Theme modifiers
    themeModifiers: {
        love: ['tender', 'passionate', 'gentle', 'deep', 'eternal'],
        solitude: ['quiet', 'peaceful', 'lonely', 'reflective', 'pure'],
        change: ['flowing', 'shifting', 'transforming', 'evolving', 'turning'],
        hope: ['rising', 'bright', 'growing', 'warming', 'guiding'],
        loss: ['fading', 'distant', 'vanishing', 'echoing', 'remembered'],
        joy: ['radiant', 'bubbling', 'soaring', 'dancing', 'singing'],
        fear: ['creeping', 'lurking', 'haunting', 'gripping', 'shadowing'],
        freedom: ['soaring', 'boundless', 'wild', 'open', 'liberated']
    },

    // Generate a haiku based on input parameters
    generate(theme, mood, natureElement) {
        const nature = this.getRandomFrom(this.natureWords[natureElement] || this.natureWords.forest);
        const moodAction = this.getRandomFrom(this.moodWords[mood] || this.moodWords.peaceful);
        const connector = this.getRandomFrom(this.connectors);
        const ending = this.getRandomFrom(this.endings);

        // Get theme modifier if available
        const themeWord = this.getThemeWord(theme);

        // Generate using different templates for variety
        const templates = [
            {
                line1: nature,
                line2: `${moodAction} ${connector} ${themeWord}`,
                line3: ending
            },
            {
                line1: `In ${themeWord}'s embrace`,
                line2: `${nature} ${moodAction}`,
                line3: ending
            },
            {
                line1: `${themeWord} awakens`,
                line2: `${connector} ${nature} so ${this.getMoodAdjective(mood)}`,
                line3: ending
            },
            {
                line1: nature,
                line2: `carries ${themeWord} ${connector} time`,
                line3: ending
            }
        ];

        const template = this.getRandomFrom(templates);

        return {
            line1: this.capitalizeFirst(template.line1),
            line2: this.capitalizeFirst(template.line2),
            line3: this.capitalizeFirst(template.line3)
        };
    },

    // Helper methods
    getRandomFrom(array) {
        return array[Math.floor(Math.random() * array.length)];
    },

    getThemeWord(theme) {
        // If theme matches our modifiers, use a random modifier
        const modifiers = this.themeModifiers[theme.toLowerCase()];
        if (modifiers) {
            return `${this.getRandomFrom(modifiers)} ${theme}`;
        }
        return theme;
    },

    getMoodAdjective(mood) {
        const adjectives = {
            peaceful: 'serene',
            melancholy: 'wistful',
            joyful: 'bright',
            contemplative: 'thoughtful',
            mysterious: 'enigmatic'
        };
        return adjectives[mood] || 'beautiful';
    },

    capitalizeFirst(str) {
        return str.charAt(0).toUpperCase() + str.slice(1);
    },

    // Format haiku as text
    formatAsText(haiku) {
        return `${haiku.line1}\n${haiku.line2}\n${haiku.line3}`;
    }
};