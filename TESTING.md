# How to Test HTML Import

## ✅ The application is running at: http://localhost:3000

## 📝 Steps to Import HTML:

### Option 1: Paste HTML (Recommended)
1. Click the **"Import HTML"** button in the toolbar
2. Copy the HTML below and paste it into the text area
3. Click **"Import"** button

### Option 2: Upload File
1. Click the **"Import HTML"** button in the toolbar
2. Click **"Upload HTML File"**
3. Select the `sample-poster.html` file from the project folder
4. The HTML will import automatically

---

## 📄 Sample HTML to Copy/Paste:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Sample Poster</title>
  <style>
    body { margin: 0; padding: 0; }
    .poster {
      width: 720px; height: 720px; position: relative;
      background: #f3f4f6; overflow: hidden; font-family: sans-serif;
    }
    .title {
      position: absolute; top: 80px; left: 40px;
      font-size: 48px; font-weight: bold; color: #111827;
    }
    .subtitle {
      position: absolute; top: 160px; left: 40px;
      font-size: 20px; color: #374151;
    }
    .hero {
      position: absolute; bottom: 0; right: 0; width: 380px; height: 380px;
      object-fit: cover; border-top-left-radius: 16px;
    }
  </style>
</head>
<body>
<div class="poster">
  <h1 class="title">Summer Sale</h1>
  <p class="subtitle">Up to <strong>50% off</strong> on select items!</p>
  <img class="hero" src="https://images.unsplash.com/photo-1520975922284-7bcd4290b0e1?q=80&w=1200&auto=format&fit=crop" alt="Model" />
</div>
</body>
</html>
```

---

## 🔍 After Import - You Should See:

- A gray background (720×720 canvas)
- Large "Summer Sale" title at top left
- "Up to 50% off on select items!" subtitle below it
- A rounded image at bottom right

---

## 🎯 Then Try These Features:

1. **Select Element**: Click on any text or image
2. **Edit Text**: Double-click text in Properties Panel (right side)
3. **Change Colors**: Use color picker in Properties Panel
4. **Move Elements**: Edit Left/Top values in Properties Panel
5. **Replace Image**: Select image, upload new one in Properties Panel
6. **Add Elements**: Click "+ Text" or "+ Image" buttons
7. **Delete**: Select element, click "Delete" button
8. **Export**: Click "Export HTML" to download your edited version

---

## 🐛 Debugging:

If nothing appears after import:
1. Open browser console (F12)
2. Look for console.log messages starting with "Canvas:"
3. Check if any errors appear
4. Make sure the HTML is pasted completely

The console will show:
- `Canvas: Importing HTML, length: [number]`
- `Canvas: Found [number] style tags`
- `Canvas: HTML import complete, stage children: [number]`
