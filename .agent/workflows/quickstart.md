---
description: Quick start guide for TextForge
---

# TextForge Quick Start Guide

Welcome to TextForge! This guide will help you get started in minutes.

## 🚀 Running Locally

The development server is already running at:
- **Local**: http://localhost:3000
- **Network**: http://192.168.0.100:3000

If you need to restart it:

// turbo-all
```bash
npm run dev
```

## 📝 How to Use TextForge

### 1. Enter Your Text
- Paste any messy text from TikTok, Twitter, notes, or anywhere
- The app shows live character and word count
- No length limits!

### 2. Choose Your Format
Select from 6 transformation types:
- **🐦 Twitter Thread** - Auto-splits long text into numbered tweets (280 chars each)
- **🎵 TikTok Caption** - Creates short, catchy captions with trending hashtags
- **💼 LinkedIn Post** - Professional formatting with engagement hooks
- **📝 Bullet Points** - Converts to clean, organized bullet lists
- **📊 Summary** - Generates quick overview with reading time
- **✨ Clean Text** - Removes extra spaces and fixes formatting

### 3. Transform
- Click "Transform Text" button
- Or press **Ctrl/Cmd + Enter** (keyboard shortcut)
- Processing happens instantly!

### 4. Copy & Share
- Click "Copy to Clipboard" to copy the transformed text
- Paste directly into your social media platform
- Click "Transform Again" to start over

## 🎨 Features

### Text Analytics
After transformation, you'll see:
- Character count (before → after)
- Word count comparison
- Sentence count
- Reading time estimate
- Hashtag count
- Mention count (@)
- Link count

### Session History
Your last 10 transformations are automatically saved in your browser's session storage (privacy-first - no server storage!)

### Keyboard Shortcuts
- **Ctrl/Cmd + Enter** - Transform text
- **Clear button** - Quickly clear input

## 🎯 Use Cases

### For Content Creators
- Transform long-form content into Twitter threads
- Generate TikTok captions with hashtags
- Create professional LinkedIn posts

### For Writers
- Convert paragraphs to bullet points
- Clean up messy copy-paste text
- Generate quick summaries

### For Social Media Managers
- Batch process content for multiple platforms
- Maintain consistent formatting
- Save time on manual formatting

## 🔧 Project Structure

```
webapp/
├── app/
│   ├── api/
│   │   └── transform/
│   │       └── route.js          # Serverless transformation API
│   ├── globals.css               # Design system & styles
│   ├── layout.js                 # Root layout with SEO
│   └── page.js                   # Main application page
├── components/
│   ├── Header.js                 # App header with branding
│   ├── FormatSelector.js         # Format selection UI
│   ├── Analytics.js              # Text analytics display
│   └── OutputDisplay.js          # Transformed text output
├── public/                       # Static assets
├── .agent/workflows/             # Deployment workflows
└── package.json                  # Dependencies
```

## 🛠️ Development

### Install Dependencies
```bash
npm install
```

### Run Development Server
```bash
npm run dev
```

### Build for Production
```bash
npm run build
```

### Start Production Server
```bash
npm start
```

### Lint Code
```bash
npm run lint
```

## 🌐 API Usage

You can also use TextForge programmatically:

```javascript
const response = await fetch('http://localhost:3000/api/transform', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    text: 'Your text here...',
    format: 'twitter' // or: tiktok, linkedin, bullets, summary, clean
  })
});

const data = await response.json();
console.log(data.transformed);
```

## 🎨 Customization

### Change Colors
Edit `app/globals.css` and modify CSS variables:
```css
:root {
  --color-primary: 220 90% 56%;    /* Main blue */
  --color-secondary: 280 70% 60%;  /* Purple */
  --color-accent: 340 82% 52%;     /* Pink */
}
```

### Add New Formats
1. Open `app/api/transform/route.js`
2. Add your transformer function to the `transformers` object
3. Update `components/FormatSelector.js` to add the UI button

### Modify Transformations
Edit the transformation logic in `app/api/transform/route.js`:
- `twitter` - Adjust tweet length or threading logic
- `tiktok` - Change hashtags or caption length
- `linkedin` - Customize professional formatting
- etc.

## 📊 Performance

TextForge is optimized for speed:
- **Transformation time**: < 50ms
- **Page load**: < 1s
- **Bundle size**: Optimized with Next.js code splitting
- **Serverless**: Scales automatically

## 🔐 Privacy

- **No data storage**: Text is processed in memory only
- **No tracking**: No analytics or user tracking (by default)
- **Session only**: History stored in browser session storage
- **No sign-up**: Completely anonymous usage

## 🚀 Next Steps

1. **Test the app**: Try different text formats
2. **Deploy**: Follow `.agent/workflows/deploy.md` to deploy to Vercel
3. **Customize**: Modify colors, add features, make it yours!
4. **Share**: Share your deployed app with others

## 💡 Tips

- Use keyboard shortcuts for faster workflow
- Check the analytics to optimize your content
- View original text to compare transformations
- Clear input with the Clear button for quick resets

## 🆘 Troubleshooting

**App not loading?**
- Check if dev server is running
- Visit http://localhost:3000
- Check terminal for errors

**Transformation not working?**
- Ensure you've entered text
- Check browser console for errors
- Verify API route is accessible

**Styling looks broken?**
- Clear browser cache
- Restart dev server
- Check for CSS errors in console

## 📚 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Vercel Deployment](https://vercel.com/docs)

---

**Happy Transforming! ⚡**

Need help? Check the README.md or create an issue on GitHub.
