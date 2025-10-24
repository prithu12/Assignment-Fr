# 🐛 Troubleshooting: HTML File Import

## ✅ Server Status
The application is running at: **http://localhost:3000**

---

## 📋 Steps to Import HTML File from PC:

### Method 1: File Upload (Recommended)
1. Open http://localhost:3000 in your browser
2. Click the **"Import HTML"** button (blue button in toolbar)
3. In the modal, under "Upload HTML File" section
4. Click the file input area
5. Browse to: `C:\Users\prith\Downloads\Vigovia-assignment-main (2)\sample-poster.html`
6. Select the file
7. The HTML will import automatically and the modal will close

### Method 2: Copy & Paste
1. Open `sample-poster.html` in a text editor
2. Copy all the content (Ctrl+A, Ctrl+C)
3. Click **"Import HTML"** button
4. Paste into the text area
5. Click the **"Import"** button

---

## 🔍 What to Check in Browser Console (F12):

After selecting a file, you should see these console messages:

```
✅ Expected Messages:
1. "File selected: sample-poster.html Size: [number] bytes"
2. "File read successfully, length: [number]"
3. "HTML sanitized, setting content"
4. "HTML imported successfully!"
5. "Canvas: Importing HTML, length: [number]"
6. "Canvas: Found 1 style tags"
7. "Canvas: Found poster container, importing children"
8. "Canvas: HTML import complete, stage children: [number]"
```

---

## ❌ Common Issues & Solutions:

### Issue 1: Nothing happens when selecting file
**Solution**: 
- Make sure you're clicking the actual file input
- Try refreshing the page (F5)
- Check browser console for errors

### Issue 2: Modal doesn't close after upload
**Solution**:
- The file might be too large
- Check console for error messages
- Try using Method 2 (Copy & Paste) instead

### Issue 3: Canvas is empty after import
**Possible causes**:
1. **DOMPurify not loaded yet** - Wait 2 seconds and try again
2. **HTML structure issue** - Check console logs
3. **No .poster class** - The HTML needs a div with class "poster"

**Quick Fix**:
```html
<!-- Make sure your HTML has this structure: -->
<div class="poster">
  <!-- Your content here -->
</div>
```

### Issue 4: File input not responding
**Solution**:
- Clear browser cache (Ctrl+Shift+Delete)
- Try a different browser
- Use Method 2 (Copy & Paste)

---

## 🎯 Quick Test - Use This Minimal HTML:

If the full sample doesn't work, try this minimal version:

```html
<!DOCTYPE html>
<html>
<head>
<style>
.poster { width: 720px; height: 720px; background: #f0f0f0; position: relative; }
h1 { position: absolute; top: 50px; left: 50px; color: #333; }
</style>
</head>
<body>
<div class="poster">
  <h1>Test Poster</h1>
</div>
</body>
</html>
```

Copy and paste this - it should show "Test Poster" on a gray background.

---

## 🔧 Debug Mode

To see detailed logs:
1. Open browser DevTools (F12)
2. Go to Console tab
3. Select a file or paste HTML
4. Watch for the console messages listed above
5. Any error will be shown in red

---

## ✅ What Success Looks Like:

After import, you should see:
- A 720×720 white canvas with a shadow
- Your HTML content rendered inside
- Styles applied correctly
- Elements are clickable (blue border when selected)

---

## 🆘 Still Not Working?

1. **Refresh the page** (F5)
2. **Clear browser cache** (Ctrl+Shift+Delete)
3. **Try different file** - use the minimal HTML above
4. **Check file size** - should be under 1MB
5. **Verify file extension** - must be .html
6. **Try paste method** instead of file upload

---

## 📝 Notes:

- Error handling is now improved with console logs
- File input resets after each upload
- Alert will show if file reading fails
- All errors are logged to browser console
