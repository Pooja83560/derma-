# 🎨 Customization Examples

## Table of Contents
1. [Updating Doctor Information](#updating-doctor-information)
2. [Modifying Services](#modifying-services)
3. [Adding Testimonials](#adding-testimonials)
4. [Creating FAQ Items](#creating-faq-items)
5. [Changing Colors](#changing-colors)
6. [Adding Blog Posts](#adding-blog-posts)
7. [Contact Information](#contact-information)

---

## Updating Doctor Information

### Find This Section in `index.html`
Search for: `Meet Our Dermatologist`

### Current Code (Around Line 230-310):
```html
<h3>Dr. Sarah Mitchell, MD</h3>
<p class="subtitle">Board-Certified Dermatologist</p>
<div class="doctor-details">
    <div class="detail-item">
        <i class="fas fa-graduation-cap"></i>
        <div>
            <h4>Education</h4>
            <p>Medical Degree from Harvard Medical School</p>
        </div>
    </div>
    <!-- ... more details ... -->
</div>
<p class="doctor-message">
    "I believe in providing personalized, cutting-edge dermatological care..."
</p>
```

### Example: Replace with Your Doctor Info
```html
<h3>Dr. James Anderson, MD, FAAD</h3>
<p class="subtitle">Board-Certified Dermatologist & Mohs Surgeon</p>
<div class="doctor-details">
    <div class="detail-item">
        <i class="fas fa-graduation-cap"></i>
        <div>
            <h4>Education</h4>
            <p>MD from Stanford University School of Medicine</p>
        </div>
    </div>
    <div class="detail-item">
        <i class="fas fa-star"></i>
        <div>
            <h4>Experience</h4>
            <p>20+ Years in Clinical & Cosmetic Dermatology</p>
        </div>
    </div>
    <div class="detail-item">
        <i class="fas fa-certificate"></i>
        <div>
            <h4>Certifications</h4>
            <p>Board Certified Dermatology, Mohs Micrographic Surgery Specialist</p>
        </div>
    </div>
    <div class="detail-item">
        <i class="fas fa-flask"></i>
        <div>
            <h4>Specialization</h4>
            <p>Skin Cancer Treatment, Cosmetic Dermatology, Laser Surgery</p>
        </div>
    </div>
</div>
<p class="doctor-message">
    "With over 20 years of experience, I'm committed to providing the highest standard of dermatological care. I focus on both health and aesthetic outcomes to help my patients look and feel their best."
</p>
```

---

## Modifying Services

### Find This Section in `index.html`
Search for: `Our Services & Treatments`

### Current Service Card Template:
```html
<div class="service-card">
    <div class="service-icon">
        <i class="fas fa-pimple"></i>
    </div>
    <h3>Acne Treatment</h3>
    <p>Advanced treatment for acne-prone skin using latest technologies and medications</p>
    <button class="btn-learn-more">Learn More</button>
</div>
```

### Example: Add a New Service
Replace any existing service or add a new one:
```html
<div class="service-card">
    <div class="service-icon">
        <i class="fas fa-wind"></i>
    </div>
    <h3>Rosacea Treatment</h3>
    <p>Specialized treatment for persistent redness, flushing, and sensitivity using advanced laser technology and medical-grade skincare</p>
    <button class="btn-learn-more">Learn More</button>
</div>
```

### Available Icons (From Font Awesome)
- `fa-pimple` - Acne
- `fa-droplet` - Pigmentation
- `fa-head-side-virus` - Hair Loss
- `fa-wand-magic-sparkles` - Laser
- `fa-flask-vial` - Chemical Treatments
- `fa-face-smile` - Anti-Aging
- `fa-shield` - Protection/Allergy
- `fa-syringe` - Injections
- `fa-fan` - Tightening
- `fa-bandage` - Scar
- `fa-circle` - Mole
- `fa-stethoscope` - Consultation
- `fa-wind` - Rosacea
- `fa-heart-pulse` - Vascular

Find more at: https://fontawesome.com/icons

---

## Adding Testimonials

### Find This Section in `index.html`
Search for: `Patient Testimonials`

### Current Testimonial Template (Around Line 430-460):
```html
<div class="testimonial-card">
    <div class="testimonial-header">
        <div class="testimonial-avatar">
            <i class="fas fa-user-circle"></i>
        </div>
        <div class="testimonial-info">
            <h4>Emily Johnson</h4>
            <p>Acne Treatment Patient</p>
        </div>
    </div>
    <div class="testimonial-rating">
        <i class="fas fa-star"></i>
        <i class="fas fa-star"></i>
        <i class="fas fa-star"></i>
        <i class="fas fa-star"></i>
        <i class="fas fa-star"></i>
    </div>
    <p class="testimonial-text">"Dr. Mitchell's acne treatment completely transformed my skin. I'm finally confident again. Highly recommend!"</p>
</div>
```

### Example: Replace with Real Testimonial
```html
<div class="testimonial-card">
    <div class="testimonial-header">
        <div class="testimonial-avatar">
            <i class="fas fa-user-circle"></i>
        </div>
        <div class="testimonial-info">
            <h4>Michael Torres</h4>
            <p>Laser Hair Removal Patient</p>
        </div>
    </div>
    <div class="testimonial-rating">
        <i class="fas fa-star"></i>
        <i class="fas fa-star"></i>
        <i class="fas fa-star"></i>
        <i class="fas fa-star"></i>
        <i class="fas fa-star"></i>
    </div>
    <p class="testimonial-text">"Saved me hours every month! The laser hair removal is painless and results are permanent. Dr. Anderson explained everything clearly. Five stars!"</p>
</div>
```

---

## Creating FAQ Items

### Find This Section in `index.html`
Search for: `Frequently Asked Questions`

### Current FAQ Template (Around Line 510-530):
```html
<div class="faq-item">
    <div class="faq-question" onclick="toggleFAQ(this)">
        <h3>How long does it take to see results?</h3>
        <i class="fas fa-chevron-down"></i>
    </div>
    <div class="faq-answer">
        <p>Results vary depending on the treatment. Most patients see initial improvements within 2-4 weeks, with optimal results after completing the full treatment course.</p>
    </div>
</div>
```

### Example: Add a New FAQ
```html
<div class="faq-item">
    <div class="faq-question" onclick="toggleFAQ(this)">
        <h3>Do treatments work on sensitive skin?</h3>
        <i class="fas fa-chevron-down"></i>
    </div>
    <div class="faq-answer">
        <p>Yes! We specialize in treating sensitive skin. We perform a patch test 24-48 hours before any treatment to ensure safety. Please inform us of any known allergies or skin sensitivities during your consultation.</p>
    </div>
</div>
```

---

## Changing Colors

### Find This Section in `css/style.css`
Search for: `:root {`

### Current Color Variables (Lines 11-22):
```css
:root {
    --primary-color: #1e88e5;
    --secondary-color: #26c6da;
    --accent-color: #4caf50;
    --dark-color: #1a1a1a;
    --light-color: #f5f5f5;
    --white: #ffffff;
    --text-color: #333333;
    --border-color: #e0e0e0;
    --shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    --shadow-lg: 0 5px 25px rgba(0, 0, 0, 0.15);
    --transition: all 0.3s ease;
}
```

### Example 1: Modern Green Theme
```css
:root {
    --primary-color: #10b981;          /* Emerald green */
    --secondary-color: #14b8a6;        /* Teal */
    --accent-color: #8b5cf6;           /* Purple */
    --dark-color: #1a1a1a;
    --light-color: #f0fdf4;            /* Light green tint */
    --white: #ffffff;
    --text-color: #1f2937;
    --border-color: #d1d5db;
    --shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    --shadow-lg: 0 5px 25px rgba(0, 0, 0, 0.15);
    --transition: all 0.3s ease;
}
```

### Example 2: Professional Purple Theme
```css
:root {
    --primary-color: #7c3aed;          /* Purple */
    --secondary-color: #ec4899;        /* Pink */
    --accent-color: #06b6d4;           /* Cyan */
    --dark-color: #1a1a1a;
    --light-color: #f3e8ff;            /* Light purple tint */
    --white: #ffffff;
    --text-color: #1f2937;
    --border-color: #d1d5db;
    --shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    --shadow-lg: 0 5px 25px rgba(0, 0, 0, 0.15);
    --transition: all 0.3s ease;
}
```

### Example 3: Minimal Neutral Theme
```css
:root {
    --primary-color: #111827;          /* Dark gray */
    --secondary-color: #6b7280;        /* Medium gray */
    --accent-color: #3b82f6;           /* Blue */
    --dark-color: #1a1a1a;
    --light-color: #f9fafb;            /* Very light gray */
    --white: #ffffff;
    --text-color: #374151;
    --border-color: #e5e7eb;
    --shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    --shadow-lg: 0 5px 25px rgba(0, 0, 0, 0.15);
    --transition: all 0.3s ease;
}
```

### Find Colors Online
- **Coolors.co** - Generate color palettes
- **Color.adobe.com** - Adobe Color Picker
- **Colorsinspo.com** - Color inspiration

---

## Adding Blog Posts

### Find This Section in `index.html`
Search for: `Skincare Blog`

### Current Blog Post Template (Around Line 590-610):
```html
<div class="blog-card">
    <div class="blog-image-placeholder">
        <i class="fas fa-image"></i>
    </div>
    <div class="blog-content">
        <span class="blog-date">July 5, 2024</span>
        <h3>Essential Skincare Tips for Summer</h3>
        <p>Protect your skin during the hot summer months with these essential skincare routines and sun protection tips.</p>
        <a href="#" class="read-more">Read More →</a>
    </div>
</div>
```

### Example: Add New Blog Post
```html
<div class="blog-card">
    <div class="blog-image-placeholder">
        <i class="fas fa-image"></i>
    </div>
    <div class="blog-content">
        <span class="blog-date">August 12, 2024</span>
        <h3>Managing Dry Skin in Winter: Complete Guide</h3>
        <p>Winter weather causes dehydration. Learn professional tips to maintain moisture and protect your skin barrier during cold months.</p>
        <a href="/blog/winter-dry-skin.html" class="read-more">Read More →</a>
    </div>
</div>
```

---

## Contact Information

### Find This Section in `index.html`
Search for: `Get in Touch`

### Address Section (Around Line 750):
```html
<div class="contact-info-card">
    <div class="contact-icon">
        <i class="fas fa-map-marker-alt"></i>
    </div>
    <h3>Address</h3>
    <p>123 Wellness Avenue, Medical Plaza</p>
    <p>New York, NY 10001, USA</p>
</div>
```

### Example: Update with Your Clinic Address
```html
<div class="contact-info-card">
    <div class="contact-icon">
        <i class="fas fa-map-marker-alt"></i>
    </div>
    <h3>Clinic Location</h3>
    <p>456 Dermatology Center Drive, Suite 200</p>
    <p>Los Angeles, CA 90028, USA</p>
</div>
```

### Phone Section:
```html
<div class="contact-info-card">
    <div class="contact-icon">
        <i class="fas fa-phone"></i>
    </div>
    <h3>Contact Numbers</h3>
    <p><strong>Appointments:</strong> (213) 555-0123</p>
    <p><strong>Emergency:</strong> (213) 555-0456</p>
</div>
```

### Email Section:
```html
<div class="contact-info-card">
    <div class="contact-icon">
        <i class="fas fa-envelope"></i>
    </div>
    <h3>Email Address</h3>
    <p>appointments@beautyderm.com</p>
    <p>support@beautyderm.com</p>
</div>
```

### Hours Section:
```html
<div class="contact-info-card">
    <div class="contact-icon">
        <i class="fas fa-clock"></i>
    </div>
    <h3>Business Hours</h3>
    <p><strong>Mon-Thu:</strong> 8:00 AM - 5:00 PM</p>
    <p><strong>Fri:</strong> 8:00 AM - 4:00 PM</p>
    <p><strong>Sat:</strong> 9:00 AM - 3:00 PM</p>
    <p><strong>Sun:</strong> Closed</p>
</div>
```

---

## Footer Updates

### Find Footer Section
Search for: `<footer class="footer">`

### Update Clinic Name:
```html
<div class="footer-section">
    <h4>Radiant Skin Care Clinic</h4>
    <p>Your custom description here...</p>
</div>
```

### Social Media Links (Around Line 850):
```html
<div class="social-links">
    <a href="https://facebook.com/yourpage" title="Facebook"><i class="fab fa-facebook"></i></a>
    <a href="https://instagram.com/yourprofile" title="Instagram"><i class="fab fa-instagram"></i></a>
    <a href="https://twitter.com/yourprofile" title="Twitter"><i class="fab fa-twitter"></i></a>
    <a href="https://linkedin.com/company/yourcompany" title="LinkedIn"><i class="fab fa-linkedin"></i></a>
</div>
```

### Newsletter Form:
```html
<form class="newsletter-form" id="newsletterForm">
    <input type="email" placeholder="Enter your email for skincare tips" required>
    <button type="submit"><i class="fas fa-arrow-right"></i></button>
</form>
```

---

## WhatsApp Integration

### Find WhatsApp Button
Search for: `whatsapp-btn`

### Update Phone Number:
```html
<a href="https://wa.me/+14155552671" class="whatsapp-btn" title="Chat with us on WhatsApp" target="_blank">
    <i class="fab fa-whatsapp"></i>
</a>
```

Replace `+14155552671` with your WhatsApp number in international format:
- US: `+1` + 10-digit number
- India: `+91` + 10-digit number
- UK: `+44` + number
- etc.

---

## Testing Your Changes

1. **Save the file** (`Ctrl+S`)
2. **Refresh browser** (`Ctrl+R` or `F5`)
3. **Hard refresh** (Clear cache): `Ctrl+Shift+R`
4. **Check console** for errors: `F12`

---

## Backup Important

Always keep a backup copy before making major changes!

---

That's it! Happy customizing! 🎉
