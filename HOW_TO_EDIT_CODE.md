# 📝 How to Edit and Paste Code

This guide shows you how to correctly edit HTML, CSS, and JavaScript files.

---

## Prerequisites: Choose a Text Editor

### Recommended Editors (All Free):

1. **Visual Studio Code** ⭐ (BEST)
   - Download: https://code.visualstudio.com/
   - Very beginner-friendly
   - Syntax highlighting
   - Auto-suggestions

2. **Notepad++**
   - Download: https://notepad-plus-plus.org/
   - Simple and fast
   - Good for small edits

3. **Sublime Text**
   - Download: https://www.sublimetext.com/
   - Professional editor
   - Free to evaluate

### On Windows:
- Right-click file → "Open with" → Select editor
- Or use: "Open with" → "Choose another app"

---

## Part 1: Finding Lines to Edit

### Method 1: Use "Find and Replace"

#### In VS Code:
1. Open the file
2. Press `Ctrl+H` (opens Find and Replace)
3. Type what you want to find
4. Type replacement text
5. Click "Replace All" or "Replace"

#### In Notepad++:
1. Open the file
2. Press `Ctrl+H`
3. Find tab → Type search text
4. Replace tab → Type replacement text
5. Click "Replace All"

### Method 2: Search by Line Number

#### In VS Code:
1. Press `Ctrl+G`
2. Type line number
3. Press Enter
4. Goes to that line

#### In Notepad++:
1. Press `Ctrl+G`
2. Type line number
3. Click OK

---

## Part 2: Editing HTML Files

### What is HTML?
- HTML defines the structure and content
- Tags look like: `<tag>content</tag>`
- File: `index.html`

### Example: Changing Text

#### BEFORE (Find this):
```html
<h3>Dr. Sarah Mitchell, MD</h3>
```

#### AFTER (Replace with this):
```html
<h3>Dr. James Anderson, MD, FAAD</h3>
```

### Step-by-Step:
1. Open `index.html` in VS Code
2. Press `Ctrl+H` (Find and Replace)
3. In "Find" field: `Dr. Sarah Mitchell, MD`
4. In "Replace" field: `Dr. James Anderson, MD, FAAD`
5. Click "Replace All"
6. Save: `Ctrl+S`

---

## Part 3: Editing CSS Files

### What is CSS?
- CSS controls colors, sizes, and styling
- File: `css/style.css`

### Common Things to Change:

#### Change Main Color
```css
/* BEFORE */
--primary-color: #1e88e5;

/* AFTER */
--primary-color: #10b981;  /* Change to green */
```

#### Change Font Size
```css
/* BEFORE */
.section-title {
    font-size: 2.5rem;
}

/* AFTER */
.section-title {
    font-size: 3rem;  /* Bigger titles */
}
```

#### Change Spacing
```css
/* BEFORE */
padding: 80px 0;

/* AFTER */
padding: 100px 0;  /* More space */
```

### Step-by-Step to Change a Color:
1. Open `css/style.css`
2. Press `Ctrl+H`
3. Find: `--primary-color: #1e88e5;`
4. Replace: `--primary-color: #10b981;`
5. Save: `Ctrl+S`
6. Refresh browser: `F5`

---

## Part 4: Editing JavaScript Files

### What is JavaScript?
- JavaScript makes things interactive
- File: `js/script.js`

### Example: Change WhatsApp Number

#### BEFORE:
```javascript
<a href="https://wa.me/1234567890"
```

#### AFTER:
```javascript
<a href="https://wa.me/+14155552671"
```

### Important: Be Careful!
- Don't delete brackets: `{}`, `[]`, `()`
- Don't delete quotes: `"` or `'`
- Don't delete semicolons: `;`
- Indent properly (spaces/tabs)

---

## Part 5: Adding New Sections

### Example: Add a New Testimonial

1. Find an existing testimonial
2. Copy the entire `<div class="testimonial-card">` block
3. Paste it below
4. Change the content inside

### TEMPLATE:
```html
<div class="testimonial-card">
    <div class="testimonial-header">
        <div class="testimonial-avatar">
            <i class="fas fa-user-circle"></i>
        </div>
        <div class="testimonial-info">
            <h4>Patient Name</h4>
            <p>Treatment Type</p>
        </div>
    </div>
    <div class="testimonial-rating">
        <i class="fas fa-star"></i>
        <i class="fas fa-star"></i>
        <i class="fas fa-star"></i>
        <i class="fas fa-star"></i>
        <i class="fas fa-star"></i>
    </div>
    <p class="testimonial-text">"Your testimonial text here..."</p>
</div>
```

### EXAMPLE - Filled Out:
```html
<div class="testimonial-card">
    <div class="testimonial-header">
        <div class="testimonial-avatar">
            <i class="fas fa-user-circle"></i>
        </div>
        <div class="testimonial-info">
            <h4>Linda Martinez</h4>
            <p>Chemical Peel Patient</p>
        </div>
    </div>
    <div class="testimonial-rating">
        <i class="fas fa-star"></i>
        <i class="fas fa-star"></i>
        <i class="fas fa-star"></i>
        <i class="fas fa-star"></i>
        <i class="fas fa-star"></i>
    </div>
    <p class="testimonial-text">"My skin looks refreshed and glowing after the chemical peel! Dr. Anderson's team is amazing!"</p>
</div>
```

---

## Part 6: Common Mistakes to Avoid

### ❌ WRONG - Missing closing tag:
```html
<h3>Clinic Name
<!-- Missing </h3> -->
```

### ✅ CORRECT:
```html
<h3>Clinic Name</h3>
```

---

### ❌ WRONG - Broken quotes:
```html
<p>This is "broken
</p>
```

### ✅ CORRECT:
```html
<p>This is "correct"</p>
```

---

### ❌ WRONG - Indentation ignored:
```html
<div>
<h3>Not indented</h3>
</div>
```

### ✅ CORRECT (for readability):
```html
<div>
    <h3>Properly indented</h3>
</div>
```

---

### ❌ WRONG - Delete CSS property:
```css
.class {
    color: red;
    /* padding: 10px; */ WRONG - removed the semicolon
}
```

### ✅ CORRECT:
```css
.class {
    color: red;
    padding: 10px;
}
```

---

## Part 7: Using Find and Replace Effectively

### Example 1: Change All Clinic Names

**Find:** `Radiant Skin Care`
**Replace:** `Your Clinic Name`

Steps:
1. `Ctrl+H`
2. Type both
3. `Replace All`

---

### Example 2: Change All Phone Numbers

**Find:** `(555) 123-4567`
**Replace:** `(213) 456-7890`

Steps:
1. `Ctrl+H`
2. Type both
3. `Replace All`

---

### Example 3: Change All Emails

**Find:** `info@radiantskincare.com`
**Replace:** `info@yourclinic.com`

Steps:
1. `Ctrl+H`
2. Type both
3. `Replace All`

---

## Part 8: Using Special Characters (RegEx)

### Simple Find and Replace:
Just type the text you want to find and replace.

### Pattern Find and Replace (Advanced):
Enable "RegEx" checkbox (in VS Code, there's an icon: `.*`)

### Examples:
- `\d+` - Find any number
- `\w+` - Find any word
- `.*` - Find anything
- `\n` - Find line breaks

**Most of the time, you don't need RegEx!**

---

## Part 9: Troubleshooting

### Problem: Changes not showing in browser

**Solution:**
1. Save file: `Ctrl+S`
2. Hard refresh browser: `Ctrl+Shift+R`
3. Close and reopen browser
4. Check browser console for errors: `F12`

### Problem: Website broken after edit

**Solution:**
1. Undo: `Ctrl+Z` (in text editor)
2. Or manually fix the broken code
3. Look for red errors in VS Code
4. Check for missing closing tags

### Problem: Can't find text to replace

**Solution:**
1. Copy the exact text from the file
2. Use `Ctrl+F` first to find it
3. Check capitalization (uppercase vs lowercase)
4. Check for extra spaces

---

## Part 10: Video Tutorial Links

- HTML editing: https://www.youtube.com/watch?v=PlxWf493en4
- CSS editing: https://www.youtube.com/watch?v=wRNinF7-kqo
- VS Code tutorial: https://www.youtube.com/watch?v=VqCgcpAypFQ

---

## Quick Checklist

- [ ] Installed text editor
- [ ] Opened `index.html`
- [ ] Made a small change
- [ ] Saved file
- [ ] Refreshed browser
- [ ] See changes appear
- [ ] Ready to customize!

---

**You're ready to edit! Start with small changes first!** 🎉
