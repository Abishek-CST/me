# Quick Start Guide 🚀

## 1. Run the Website Locally

### Using Python (Built-in on most systems)

```powershell
# Navigate to project folder
cd "c:\Users\HP\Desktop\New folder (7)"

# Start HTTP server
python -m http.server 8000

# Open browser to:
# http://localhost:8000
```

### Using Python 3
```powershell
python3 -m http.server 8000
```

### Using Node.js
```powershell
# Install if needed
npm install -g http-server

# Run server
http-server
```

## 2. View on Phone/Tablet

While the HTTP server is running:

1. Find your computer's IP address:
```powershell
ipconfig
# Look for "IPv4 Address" (something like 192.168.1.100)
```

2. On your phone/tablet, open browser and go to:
```
http://YOUR-IP-ADDRESS:8000
```

## 3. Audio & Features Checklist

✅ **Audio Playing**
- Hover over timeline items (desktop)
- Tap timeline items (mobile)
- Check browser console (F12 → Console) for errors

✅ **Mobile Responsive**
- Desktop: Full layout with large cards
- Tablet (600px-1024px): Medium cards
- Mobile (<600px): Single column, compact
- Tiny screens (<400px): Extra optimized

✅ **Features Working**
- Timeline audio on hover/tap
- Photo gallery with captions
- Hidden image reveal on item 05
- Navigation menu (mobile hamburger)
- Floating hearts animation
- Typewriter letter animation

## 4. Push to GitHub

See `GITHUB_SETUP.md` for detailed instructions.

Quick command:
```powershell
# Create repo on GitHub first, then:
git remote add origin https://github.com/YOUR-USERNAME/your-repo.git
git branch -M main
git push -u origin main
```

## 5. Make Changes

### Edit Website Content
1. Edit `index.html` for text/structure
2. Edit `style.css` for styling
3. Edit `script.js` for functionality
4. Refresh browser to see changes

### Add Your Audio
1. Place audio files (as .mp3) in project folder
2. Update file names in `index.html` onmouseover attributes

### Add Your Photos
1. Place photo files (.jpeg) in project folder
2. Update image src in `index.html` photo-grid section

### Commit Changes
```powershell
git add .
git commit -m "Description of changes"
git push
```

## 6. File Structure

```
love-letter-website/
├── index.html          ← Main content
├── style.css           ← Styling & responsive design
├── script.js           ← Audio & animations
├── README.md           ← Full documentation
├── GITHUB_SETUP.md     ← How to push to GitHub
├── QUICKSTART.md       ← This file
├── .gitignore          ← Files to ignore in git
├── 1.jpeg - 7.jpeg     ← Your photos
└── 1.mp3 - 6.mp3       ← Your audio files
```

## 7. Key Features & How They Work

### Timeline Audio
```html
<div class="timeline-card" 
     onmouseover="playSound('1.mp3')" 
     onmouseout="stopSound()">
```

### Photo Gallery
```html
<figure class="photo-card">
  <img src="1.jpeg" alt="Photo">
  <figcaption><strong>Title</strong></figcaption>
</figure>
```

### Hidden Image Reveal
```html
onmouseover="playSound('5.mp3'); showImage('hiddenImage05')"
onmouseout="stopSound(); hideImage('hiddenImage05')"
```

## 8. Mobile Testing

Press `F12` in browser to open DevTools:

1. Click mobile device icon (top-left)
2. Select device:
   - iPhone 12/13/14
   - iPad
   - Samsung Galaxy
   - Custom dimensions
3. Test all features

## 9. Performance Tips

- Use optimized images (compress before uploading)
- Compress audio files if they're large
- Clear cache if changes don't show
- Use incognito mode for fresh test

## 10. Troubleshooting

| Problem | Solution |
|---------|----------|
| No audio | Use HTTP server, not file:// |
| Broken layout | Check viewport meta tag in HTML |
| Menu not working | Clear cache, refresh page |
| Images not showing | Check file paths and .jpeg extension |
| Slow performance | Compress audio/images |

## Commands Reference

```powershell
# Start server
python -m http.server 8000

# Stop server (Ctrl+C in terminal)

# Check git status
git status

# Add changes
git add .

# Commit
git commit -m "Your message"

# Push to GitHub
git push

# View changes
git log
```

## Next: Deploy to GitHub Pages

1. Push code to GitHub
2. Go to Settings → Pages
3. Select "main" branch
4. Your site goes live at: https://username.github.io/repo-name/

## Support

- Check README.md for full documentation
- Check GITHUB_SETUP.md for detailed GitHub guide
- Press F12 → Console tab to see error messages
- Read comments in HTML/CSS/JS files

---

**Everything is set up and ready! 💖**

Start the server, open http://localhost:8000, and enjoy your website!
