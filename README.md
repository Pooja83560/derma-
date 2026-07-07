# Radiant Skin Care Clinic - Professional Dermatology Website

A modern, professional, and fully responsive website for a skin specialist clinic with advanced features and elegant design.

## ✅ Project Output (What you get)
- A single-page clinic website (`index.html`) with sections for: Home/Hero, About Doctor, Services, Before & After Gallery, Testimonials, FAQs, Blog, Booking, Contact, and Footer.
- Fully styled and responsive UI using `css/style.css`.
- Interactive features in `js/script.js` (navigation toggle, FAQ accordion, scroll-to-top, form validation, WhatsApp button, modals/lightbox).
- All image “image boxes” (hero, doctor, gallery, blog) are populated with **skin specialist / dermatology related SVGs** from the `images/` folder.

## 📁 Project Structure

```
Skin/
├── index.html                 # Main HTML file (single-page website)
├── css/
│   └── style.css             # All styling and responsive design
├── js/
│   └── script.js             # All interactive functionality
├── images/                   # Folder for storing images
│   ├── hero.jpg             # Hero section image (recommended: 1920x1080px)
│   ├── doctor.jpg           # Doctor profile photo (recommended: 500x600px)
│   ├── services/            # Service-related images
│   ├── gallery/             # Before & After gallery images
│   └── testimonials/        # Testimonial avatar images
├── assets/                   # Additional assets (icons, fonts, etc.)
└── README.md                # This file

```

## 🚀 Getting Started

### Prerequisites
- A web browser (Chrome, Firefox, Safari, Edge, etc.)
- A text editor (VS Code, Sublime Text, Notepad++, etc.) - Optional for customization
- No server or backend required for basic functionality

### Installation Steps

1. **Extract/Download the Project**
   - The project folder `Skin` is already created at: `d:\Autocad\OneDrive\Desktop\Skin`

2. **Open in Browser**
   - Double-click `index.html` to open in your default browser, OR
   - Right-click `index.html` → Open with → Choose your browser

3. **That's it!** The website is ready to use.

## 📸 Adding Images to Your Website

### Adding Hero Section Image
1. Prepare an image of healthy skin (recommended size: 1920x1080px, ideally 500KB-2MB)
2. Save it as `hero.jpg` in the `images/` folder
3. Open `index.html` in a text editor
4. Find this line (around line 174):
   ```html
   <div class="hero-image-placeholder">
       <i class="fas fa-image"></i>
       <p>Healthy Skin Image (1920x1080)</p>
   </div>
   ```
5. Replace it with:
   ```html
   <img src="images/hero.jpg" alt="Healthy Skin" class="hero-image">
   ```

### Adding Doctor Photo
1. Prepare a professional doctor photo (recommended size: 500x600px)
2. Save it as `doctor.jpg` in the `images/` folder
3. Find this section (around line 239):
   ```html
   <div class="doctor-image-placeholder">
       <i class="fas fa-user-doctor"></i>
       <p>Doctor Photo</p>
   </div>
   ```
4. Replace it with:
   ```html
   <img src="images/doctor.jpg" alt="Dr. Sarah Mitchell" class="doctor-image">
   ```

### Adding Before & After Gallery Images
1. Prepare 6 before & after images (recommended size: 400x400px each)
2. Save them as `before-after-1.jpg`, `before-after-2.jpg`, etc., in the `images/` folder
3. Find the gallery section (around line 400) and replace each placeholder:
   ```html
   <div class="gallery-image-placeholder">
       <i class="fas fa-image"></i>
       <p>Before & After 1</p>
   </div>
   ```
   With:
   ```html
   <img src="images/before-after-1.jpg" alt="Before and After 1" class="gallery-image">
   ```

## ✏️ Customizing Content

### Update Clinic Name and Details

1. **Open `index.html`** in a text editor
2. **Find and replace** these sections:

#### Update Clinic Information (Contact Section)
Search for: `123 Wellness Avenue, Medical Plaza`
Replace with your clinic address

#### Update Phone Numbers
Search for: `(555) 123-4567`
Replace with your phone number

#### Update Email
Search for: `info@radiantskincare.com`
Replace with your email

#### Update WhatsApp Link
Find this line (around line 900):
```html
<a href="https://wa.me/1234567890" class="whatsapp-btn"
```
Replace `1234567890` with your WhatsApp number (with country code, e.g., +14155552671)

#### Update Clinic Hours
Find the clinic hours section and update:
```html
<p><strong>Mon-Fri:</strong> 9:00 AM - 6:00 PM</p>
<p><strong>Sat:</strong> 10:00 AM - 4:00 PM</p>
<p><strong>Sun:</strong> Closed</p>
```

#### Update Doctor Information
Find the "About Doctor" section and update:
- Doctor name
- Qualifications
- Years of experience
- Certifications
- Areas of specialization

### Update Services
Each service card has this structure:
```html
<div class="service-card">
    <div class="service-icon">
        <i class="fas fa-icon-name"></i>  <!-- Change icon here -->
    </div>
    <h3>Service Name</h3>              <!-- Update service name -->
    <p>Service description...</p>      <!-- Update description -->
    <button class="btn-learn-more">Learn More</button>
</div>
```

### Add Google Maps Integration
Find this section in the Contact area:
```html
<div class="map-placeholder">
    <i class="fas fa-map"></i>
    <p>Google Maps Integration</p>
</div>
```

Replace with:
```html
<iframe src="https://www.google.com/maps/embed?pb=YOUR_EMBED_CODE" width="100%" height="400" style="border-radius: 15px;" allowfullscreen="" loading="lazy"></iframe>
```

To get the embed code:
1. Go to Google Maps
2. Find your clinic location
3. Click "Share" → "Embed a map"
4. Copy the iframe code

## 🎨 Customizing Colors

To change the color theme, edit `css/style.css`:

Find the CSS variables at the top of the file (around line 11):
```css
:root {
    --primary-color: #1e88e5;        /* Main blue */
    --secondary-color: #26c6da;      /* Cyan/light blue */
    --accent-color: #4caf50;         /* Green */
    /* ... other colors ... */
}
```

Change these hex codes to your preferred colors:
- `#1e88e5` - Main primary color
- `#26c6da` - Secondary/accent color
- `#4caf50` - Success/accent color (for buttons)

## ⚙️ Features

### ✅ Responsive Design
- Works perfectly on desktop, tablet, and mobile devices
- Automatic layout adjustment based on screen size
- Touch-friendly navigation

### ✅ Interactive Elements
- Smooth scrolling navigation
- Animated service cards
- FAQ accordion
- Form validation
- WhatsApp floating button
- Scroll-to-top button

### ✅ Performance
- Lazy loading for images
- Optimized CSS and JavaScript
- Minimal external dependencies
- Fast loading times

### ✅ SEO Friendly
- Semantic HTML structure
- Meta tags for SEO
- Proper heading hierarchy
- Alt text for images

### ✅ Accessibility
- ARIA labels where needed
- Keyboard navigation support
- Color contrast compliance
- Screen reader friendly

## 📝 Editing Content

### To edit blog posts:
Find the Blog section and update the cards with your content:
```html
<div class="blog-card">
    <span class="blog-date">July 5, 2024</span>
    <h3>Blog Title</h3>
    <p>Blog description...</p>
</div>
```

### To edit testimonials:
Find the Testimonials section and update:
```html
<div class="testimonial-card">
    <h4>Patient Name</h4>
    <p>Patient Treatment Type</p>
    <p>"Testimonial text..."</p>
</div>
```

### To edit FAQ:
Find the FAQ section and update:
```html
<div class="faq-item">
    <div class="faq-question" onclick="toggleFAQ(this)">
        <h3>Your Question?</h3>
    </div>
    <div class="faq-answer">
        <p>Your answer here...</p>
    </div>
</div>
```

## 🔧 Advanced Customization

### Changing Fonts
To change the default fonts, edit line 5 in `index.html`:
```html
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&family=Lato:wght@300;400;700&display=swap" rel="stylesheet">
```

Replace with any fonts from Google Fonts: https://fonts.google.com

Then update `css/style.css` variables:
```css
body {
    font-family: 'YourFont', sans-serif;
}

h1, h2, h3 {
    font-family: 'YourFont', sans-serif;
}
```

### Adding New Sections
To add a new section, create a new `<section>` in the HTML with proper styling in CSS.

### Connecting to a Backend
For form submissions, you would need:
1. A backend service (Node.js, Python, PHP, etc.)
2. Update the form action in JavaScript

## 📞 Contact Form Integration

Currently, the booking form shows a success message but doesn't submit data. To make it functional:

1. **Option 1: Using Formspree (Free)**
   - Go to https://formspree.io/
   - Create an account and get your form endpoint
   - Update the form submission in `js/script.js`

2. **Option 2: Using Your Own Backend**
   - Create a backend endpoint
   - Update the fetch call in the form handler

## 🌐 Deployment

To deploy this website online:

1. **Free Options:**
   - GitHub Pages (https://pages.github.com/)
   - Netlify (https://www.netlify.com/)
   - Vercel (https://vercel.com/)
   - Firebase (https://firebase.google.com/)

2. **Paid Hosting:**
   - Any web hosting provider (GoDaddy, Hostinger, Bluehost, etc.)
   - Simply upload the files via FTP

3. **Steps:**
   - Create an account on your chosen platform
   - Upload all files (index.html, css/, js/, images/)
   - Get your domain name
   - Point domain to your hosting

## 📋 Checklist Before Launch

- [ ] Update all clinic information
- [ ] Add high-quality images
- [ ] Update doctor information
- [ ] Add real testimonials
- [ ] Update contact details
- [ ] Update clinic hours
- [ ] Add Google Maps
- [ ] Set up WhatsApp link
- [ ] Test on mobile devices
- [ ] Test all links and buttons
- [ ] Set up contact form
- [ ] Enable newsletter subscription
- [ ] Check spelling and grammar
- [ ] Optimize images for web
- [ ] Set up Google Analytics (optional)

## 🐛 Troubleshooting

### Images not showing?
- Ensure images are in the `images/` folder
- Check file names match exactly (case-sensitive)
- Verify image paths in HTML are correct

### Styles not applying?
- Clear browser cache (Ctrl+Shift+Delete)
- Check CSS file path is correct
- Ensure `css/style.css` is in the `css/` folder

### Navigation not working?
- Check that section IDs match anchor links
- Ensure JavaScript file is loaded
- Open browser console (F12) for error messages

### Form not submitting?
- Check browser console for errors
- Ensure all required fields are filled
- Verify form is properly connected to backend

## 📚 Resources

- **Icons:** Font Awesome (https://fontawesome.com/)
- **Fonts:** Google Fonts (https://fonts.google.com/)
- **Colors:** Color Picker (https://coolors.co/)
- **Responsive Design:** MDN Web Docs (https://developer.mozilla.org/)
- **HTML/CSS/JavaScript:** W3Schools (https://www.w3schools.com/)

## 📄 License

This template is free to use for personal and commercial projects.

## 💬 Support

For issues or questions:
1. Check the troubleshooting section
2. Review the browser console for errors
3. Verify all file paths and names

---

**Version:** 1.0  
**Last Updated:** July 2024  
**Created for:** Radiant Skin Care Clinic

Happy maintaining your website! 🎉
