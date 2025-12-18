# 🌸 Haiku Generator

A beautiful web application that generates haikus based on your chosen theme, mood, and nature element. Built with vanilla JavaScript and designed for easy deployment to Cloudflare Pages with Supabase backend.

## ✨ Features

- **Interactive Haiku Generation**: Create personalized haikus by selecting theme, mood, and nature elements
- **Beautiful UI**: Clean, responsive design with smooth animations
- **Cloud Storage**: Save haikus to Supabase (PostgreSQL) database
- **Collection View**: Browse and manage your saved haikus
- **Zero Dependencies**: Pure HTML/CSS/JS - no build step required
- **Easy Deployment**: Ready for Cloudflare Pages deployment

## 🚀 Live Demo

Visit the live app: [Your Cloudflare Pages URL]

## 📱 How to Use

1. **Enter a Theme**: Type any theme like "love", "solitude", "change", etc.
2. **Select a Mood**: Choose from peaceful, melancholy, joyful, contemplative, or mysterious
3. **Pick Nature Element**: Select spring, summer, autumn, winter, ocean, mountain, or forest
4. **Generate**: Click the button to create your unique haiku
5. **Save & Collect**: Haikus are automatically saved to your collection

## 🛠️ Technical Details

### Architecture
- **Frontend**: Vanilla HTML/CSS/JavaScript (no frameworks)
- **Backend**: Supabase (PostgreSQL with REST API)
- **Hosting**: Cloudflare Pages (static hosting)
- **Generation**: Rule-based algorithm with curated word pools

### Files Structure
```
├── index.html          # Main application page
├── style.css           # Styling and responsive design
├── app.js             # Main application logic
├── haiku-generator.js # Rule-based haiku generation
├── config.js          # Supabase configuration
└── README.md          # This file
```

### Browser Support
- Modern browsers (Chrome 60+, Firefox 60+, Safari 12+)
- Mobile responsive design
- Progressive enhancement

## 🔒 Security

- No sensitive data exposed in frontend code
- Supabase anon key is safe for client-side use
- Row Level Security (RLS) enabled on database
- Local storage fallback if database unavailable

## 🎨 Customization

### Adding New Nature Elements
Edit `haiku-generator.js` → `natureWords` object to add new categories.

### Adding New Moods
Edit `haiku-generator.js` → `moodWords` object to add new emotional tones.

### Styling
Modify `style.css` to change colors, layouts, or animations.

## 🚀 Deployment

This app is deployed on Cloudflare Pages with Supabase backend:

1. **Supabase Setup**: PostgreSQL database for haiku storage
2. **Cloudflare Pages**: Static hosting with global CDN
3. **Zero Configuration**: No build process required

## 📝 License

MIT License - feel free to use and modify!

## 🙏 Acknowledgments

- Inspired by traditional Japanese haiku poetry (5-7-5 syllable structure)
- Built with love for poetry and nature
- Powered by Supabase and Cloudflare

---

*"In code we trust, but in haiku we find poetry"* 🌸