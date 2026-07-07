# ⚡ Quick Reference Cheat Sheet

## 🚀 Quick Start (1 minute)
```
1. Double-click: index.html
2. Website opens in browser
3. Done! ✅
```

---

## 📂 File Locations

| File | Purpose | Edit For |
|------|---------|----------|
| `index.html` | Website content | Text, sections, structure |
| `css/style.css` | Design & colors | Colors, fonts, spacing |
| `js/script.js` | Functionality | Interactions, forms |
| `images/` | Your images | Photos, gallery |

---

## 🎯 Common Edits

### Change Clinic Name
```
Find: Radiant Skin Care Clinic
Replace: Your Clinic Name
Use: Ctrl+H in text editor
```

### Change Main Color
```
File: css/style.css
Find: --primary-color: #1e88e5;
Replace: --primary-color: #YOUR_COLOR;

Color picker: https://coolors.co/
```

### Change Doctor Name
```
Find: Dr. Sarah Mitchell, MD
Replace: Your Doctor Name
Use: Ctrl+H
```

### Update Phone Number
```
Find: (555) 123-4567
Replace: Your Phone Number
Use: Ctrl+H
```

### Update WhatsApp Link
```
Find: https://wa.me/1234567890
Replace: https://wa.me/+YOUR_PHONE
Example: +14155552671
```

---

## 🖼️ Image Names & Sizes

| Image | Location | Size | Format |
|-------|----------|------|--------|
| Hero | `images/hero.jpg` | 1920x1080px | JPG |
| Doctor | `images/doctor.jpg` | 500x600px | JPG |
| Before/After 1-6 | `images/before-after-*.jpg` | 400x400px | JPG |
| Blog | `images/blog-*.jpg` | 800x400px | JPG |

---

## 🎨 Color Codes

### Current Theme
```css
--primary-color: #1e88e5;      (Blue)
--secondary-color: #26c6da;    (Cyan)
--accent-color: #4caf50;       (Green)
```

### Alternative Themes

**Green Theme:**
```css
--primary-color: #10b981;
--secondary-color: #14b8a6;
--accent-color: #8b5cf6;
```

**Purple Theme:**
```css
--primary-color: #7c3aed;
--secondary-color: #ec4899;
--accent-color: #06b6d4;
```

**Minimal Theme:**
```css
--primary-color: #111827;
--secondary-color: #6b7280;
--accent-color: #3b82f6;
```

---

## 🔍 Finding Content to Edit

### Line Numbers (Approximate)

| Section | Line # |
|---------|--------|
| Navigation | 30-50 |
| Hero Section | 70-100 |
| About Doctor | 230-310 |
| Services | 260-380 |
| Gallery | 350-440 |
| Testimonials | 430-500 |
| FAQ | 510-580 |
| Blog | 590-650 |
| Booking Form | 660-730 |
| Contact | 740-800 |
| Footer | 840-900 |
| WhatsApp Button | ~900 |

---

## 💾 Keyboard Shortcuts

| Action | Windows | Mac |
|--------|---------|-----|
| Find | Ctrl+F | Cmd+F |
| Find & Replace | Ctrl+H | Cmd+H |
| Save | Ctrl+S | Cmd+S |
| Undo | Ctrl+Z | Cmd+Z |
| Redo | Ctrl+Y | Cmd+Y |
| Go to Line | Ctrl+G | Cmd+G |
| Hard Refresh | Ctrl+Shift+R | Cmd+Shift+R |
| Open DevTools | F12 | F12 |

---

## 📋 HTML Template Snippets

### Service Card Template
```html
<div class="service-card">
    <div class="service-icon">
        <i class="fas fa-icon-name"></i>
    </div>
    <h3>Service Name</h3>
    <p>Service description here...</p>
    <button class="btn-learn-more">Learn More</button>
</div>
```

### Testimonial Template
```html
<div class="testimonial-card">
    <div class="testimonial-header">
        <div class="testimonial-avatar">
            <i class="fas fa-user-circle"></i>
        </div>
        <div class="testimonial-info">
            <h4>Name</h4>
            <p>Treatment</p>
        </div>
    </div>
    <div class="testimonial-rating">
        <i class="fas fa-star"></i>
        <i class="fas fa-star"></i>
        <i class="fas fa-star"></i>
        <i class="fas fa-star"></i>
        <i class="fas fa-star"></i>
    </div>
    <p class="testimonial-text">"Review text..."</p>
</div>
```

### FAQ Template
```html
<div class="faq-item">
    <div class="faq-question" onclick="toggleFAQ(this)">
        <h3>Your Question?</h3>
        <i class="fas fa-chevron-down"></i>
    </div>
    <div class="faq-answer">
        <p>Your answer here...</p>
    </div>
</div>
```

---

## 🎬 Font Awesome Icons

Popular icons for healthcare:
```
fa-pimple          (Acne)
fa-droplet         (Pigmentation)
fa-head-side-virus (Hair Loss)
fa-wand-magic      (Laser)
fa-flask-vial      (Treatment)
fa-face-smile      (Happy/Anti-aging)
fa-shield          (Protection)
fa-syringe         (Injection)
fa-heart-pulse     (Health)
fa-user-doctor     (Doctor)
fa-stethoscope     (Medical)
fa-map-marker      (Location)
fa-phone           (Phone)
fa-envelope        (Email)
fa-clock           (Hours)
```

Find more: https://fontawesome.com/

---

## ✅ Testing Checklist

```
□ Hero section displays
□ All sections visible
□ Images load properly
□ Navigation links work
□ Forms submit (shows message)
□ Buttons clickable
□ Mobile view responsive
□ Desktop looks good
□ Tablet layout correct
□ No console errors (F12)
□ Fast loading time
```

---

## 📱 Responsive Breakpoints

```css
/* Mobile first */
max-width: 480px

/* Tablet */
max-width: 768px

/* Desktop */
max-width: 1024px

/* Large screen */
max-width: 1400px
```

---

## 🌐 Deployment Options

| Platform | Cost | Ease | Best For |
|----------|------|------|----------|
| Netlify | Free | ⭐⭐⭐ | Static sites |
| GitHub Pages | Free | ⭐⭐ | GitHub users |
| Vercel | Free | ⭐⭐⭐ | Developers |
| Godaddy | $5-15/mo | ⭐⭐ | Traditional |
| Hostinger | $3-10/mo | ⭐⭐ | Budget |

---

## 🔗 Important Links

| Resource | URL |
|----------|-----|
| Font Awesome Icons | fontawesome.com |
| Google Fonts | fonts.google.com |
| Color Picker | coolors.co |
| Code Editor | code.visualstudio.com |
| Web Hosting | netlify.com |
| Domain | namecheap.com |
| WhatsApp Share | wa.me/YOUR_NUMBER |
| Google Maps | maps.google.com |

---

## 💡 Tips & Tricks

### Speed Up Edits
```
1. Use Find & Replace (Ctrl+H)
2. Make multiple changes at once
3. Use keyboard shortcuts
4. Keep backup before major changes
```

### Avoid Common Mistakes
```
✗ Don't delete closing tags (</div>)
✗ Don't remove curly braces {}
✗ Don't remove semicolons (;)
✗ Don't ignore case sensitivity
✗ Don't forget quotes in HTML attributes
```

### Debug Faster
```
1. Open DevTools: F12
2. Check Console tab for errors
3. Check Network tab for missing files
4. Use Elements tab to inspect HTML
5. Use Sources tab to debug JS
```

---

## 📞 Quick Contact Updates

### To Update All Contact Info
```
Find & Replace each:
(555) 123-4567 → Your phone
info@radiantskincare.com → Your email
123 Wellness Avenue → Your address
9:00 AM - 6:00 PM → Your hours
```

---

## 🎓 Learning Curve

```
Easy (5-10 min)
├─ Change text content
├─ Update phone numbers
└─ Change colors

Medium (15-30 min)
├─ Add new sections
├─ Replace images
├─ Modify fonts
└─ Adjust spacing

Advanced (1+ hours)
├─ Add backend
├─ Create blog system
├─ Add payments
└─ Full customization
```

---

## ❌ When Something Breaks

### Quick Fixes
```
1. Ctrl+Z (Undo last change)
2. Ctrl+Shift+R (Hard refresh browser)
3. F12 (Check console for errors)
4. Close/reopen browser
5. Check file was saved
6. Restore from backup
```

---

## 📊 File Sizes (Typical)

```
index.html      ~80 KB
style.css       ~50 KB
script.js       ~15 KB
images/         ~5 MB (depends on images)
TOTAL           ~5-6 MB
```

---

## 🎯 Perfect For

✅ Dermatology clinics  
✅ Skin specialists  
✅ Beauty centers  
✅ Medical practices  
✅ Professional services  

---

## 🚫 Not Recommended For

❌ E-commerce stores (need payments)  
❌ Large blogs (need database)  
❌ Community sites (need user management)  

---

## 📖 Documentation Files

1. **README.md** - Full docs (20 min read)
2. **QUICK_START.md** - Get started (5 min read)
3. **CUSTOMIZATION_GUIDE.md** - Examples (10 min read)
4. **HOW_TO_EDIT_CODE.md** - Learn editing (15 min read)
5. **MASTER_GUIDE.md** - Complete guide (30 min read)
6. **STREAMLIT_ALTERNATIVE.md** - Python option (10 min read)
7. **THIS FILE** - Quick reference (5 min read)

---

## ⏱️ Time Estimates

| Task | Time |
|------|------|
| Open website | 1 min |
| Add images | 15 min |
| Update text | 20 min |
| Customize colors | 10 min |
| Test thoroughly | 15 min |
| **Total Setup** | **~60 min** |

---

**You've got this! 🎉**

For detailed help, see the documentation files.
