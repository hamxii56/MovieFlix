# 🎬 MovieFlix - Movie Search App

Live Demo: https://hamxii56.github.io/MovieFlix/

A responsive movie search app built with vanilla JavaScript and OMDb API. Search any movie and get full details including IMDB rating, plot, cast, and poster.


### **Features**
- 🔍 **Real-time Search**: Search movies using OMDb API
- 📱 **Fully Responsive**: Works on mobile, tablet, and desktop
- 🎭 **Movie Details Modal**: Click any card to see full plot, IMDB rating, runtime, genre, and actors
- ⚡ **Fast & Lightweight**: Built with pure HTML, CSS, and JavaScript - no frameworks
- 🎨 **Modern UI**: Dark theme with smooth hover effects and animations
- ❌ **Error Handling**: Shows loading states and error messages for failed searches

### **Tech Stack**
- **Frontend**: HTML5, CSS3, JavaScript ES6+
- **API**: OMDb API
- **Deployment**: GitHub Pages
- **Features Used**: Fetch API, Async/Await, DOM Manipulation, Event Listeners

### **How to Run Locally**
1. Clone the repo:
   ```bash
   git clone https://github.com/hamxii56/MovieFlix.git
   cd MovieFlix
   ```
2. Get a free OMDb API key (see below) and paste it into `script.js` (`const API_KEY = "..."`).
3. Open `index.html` in your browser — no build step needed.

### **OMDb API Key (free)**
1. Go to https://www.omdbapi.com/apikey.aspx and choose the free plan (1,000 requests/day).
2. OMDb emails you an API key.
3. Paste it in `script.js`:
   ```js
   const API_KEY = "your-key-here";
   ```

> The live demo needs a key too — without one, searches show a message asking for the key. Never commit a real key to a public repo.
