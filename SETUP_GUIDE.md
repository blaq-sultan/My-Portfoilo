# Portfolio Setup Guide

This guide will help you complete the setup of your portfolio website.

## 📋 Quick Setup Checklist

- [ ] Configure Formspree for contact form
- [ ] Replace project placeholder images with actual screenshots
- [ ] Update GitHub repository links
- [ ] Customize personal information
- [ ] Test contact form
- [ ] Deploy to hosting platform

## 📧 Formspree Setup (Contact Form)

### Step 1: Create Formspree Account

1. Go to [https://formspree.io](https://formspree.io)
2. Click "Sign Up" and create a free account
3. Verify your email address

### Step 2: Create a New Form

1. After logging in, click "New Form"
2. Name your form (e.g., "Portfolio Contact")
3. Copy your form ID (it looks like: `xzbklmno` or `abc123xyz`)

### Step 3: Update Your Code

**In `script.js`:**

Find this section (around line 256):
```javascript
const FORMSPREE_ENABLED = false; // Set to true after configuring Formspree
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/YOUR_FORMSPREE_ID';
```

Replace with:
```javascript
const FORMSPREE_ENABLED = true; // Set to true after configuring Formspree
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/YOUR_ACTUAL_FORM_ID';
```
(Replace `YOUR_ACTUAL_FORM_ID` with your form ID from Step 2)

**In `index.html`:**

Find the contact form (around line 347):
```html
<form ... action="https://formspree.io/f/YOUR_FORMSPREE_ID" method="POST" ...>
```

Replace `YOUR_FORMSPREE_ID` with your actual form ID.

### Step 4: Test the Form

1. Open your website in a browser
2. Navigate to the Contact section
3. Fill out and submit the form
4. Check your Formspree dashboard for the submission

### Step 5: Customize Email (Optional)

1. In Formspree dashboard, go to your form settings
2. Set up email notifications
3. Customize the email template if desired

---

## 🖼️ Project Images Setup

### Adding Your Project Screenshots

1. **Prepare Images:**
   - Recommended size: 1200x800px (3:2 ratio)
   - Format: JPG or WebP for best performance
   - Optimize images using [TinyPNG](https://tinypng.com) or similar

2. **Add Images to Project:**
   - Create an `images` folder in your project directory
   - Add your project screenshots there

3. **Update HTML:**
   - Open `index.html`
   - Find project cards (around line 180)
   - Update image `src` attributes:
   
   ```html
   <!-- Change from: -->
   <img src="https://via.placeholder.com/600x400/..." alt="...">
   
   <!-- To: -->
   <img src="images/project1-screenshot.jpg" alt="Project 1 Screenshot">
   ```

### Image Naming Convention

Use descriptive names:
- `project1-landing-page.jpg`
- `project2-react-app.jpg`
- `project3-ui-design.jpg`

---

## 🔗 Update GitHub Links

1. Find all GitHub links in `index.html`:
   - Search for `https://github.com`
   
2. Replace with your actual repository URLs:
   ```html
   <!-- Change from: -->
   <a href="https://github.com" ...>GitHub</a>
   
   <!-- To: -->
   <a href="https://github.com/joelnkonye/project-name" ...>GitHub</a>
   ```

3. Update structured data in `index.html` head section:
   ```json
   "sameAs": [
     "https://www.linkedin.com/in/joel-nkonye-7b528337a/",
     "https://x.com/Joel_Nkonye",
     "https://github.com/joelnkonye"  // Update this
   ]
   ```

---

## ✏️ Customize Personal Information

### Update Meta Tags

In `index.html` head section, update:
- Page title
- Meta description
- Open Graph URLs (when you have your domain)
- Twitter card info

### Update Contact Information

In `index.html` contact section:
- Verify email address
- Update social media links
- Add any missing platforms

### Update Experience Section

In `index.html` experience section:
- Add real work history
- Update dates and company names
- Add actual responsibilities and achievements
- List real technologies used

### Update About Section

Customize the about text to reflect:
- Your actual experience level
- Real projects you've worked on
- Technologies you're currently learning
- Your professional goals

---

## 🚀 Deployment

### Option 1: GitHub Pages (Free)

1. Push your code to a GitHub repository
2. Go to repository → Settings → Pages
3. Select source branch (usually `main`)
4. Your site will be at: `https://username.github.io/repository-name`
5. Update `robots.txt` with your actual URL

### Option 2: Netlify (Recommended - Free)

1. Go to [netlify.com](https://netlify.com)
2. Sign up/login
3. Drag and drop your project folder, OR
4. Connect your GitHub repository for auto-deploy
5. Get a free `.netlify.app` domain or add your custom domain

### Option 3: Vercel (Free)

1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in your project directory
3. Follow the prompts
4. Your site will be deployed!

---

## ✅ Testing Checklist

Before going live, test:

- [ ] All navigation links work
- [ ] Contact form submits successfully
- [ ] Form validation works
- [ ] Images load correctly
- [ ] Mobile responsive design works
- [ ] All external links work (GitHub, LinkedIn, etc.)
- [ ] Smooth scrolling works
- [ ] Animations don't cause performance issues
- [ ] Site loads quickly
- [ ] No console errors

---

## 🎨 Optional Customizations

### Change Color Scheme

In `style.css`, update CSS variables:
```css
:root {
    --primary-color: #0084ff;      /* Your primary color */
    --secondary-color: #7f42a7;    /* Your secondary color */
    /* ... more colors */
}
```

### Add More Skills

In `index.html` skills section, add more skills following the existing pattern:
```html
<li>
    <i class="fab fa-vuejs" aria-hidden="true"></i>
    <span>Vue.js</span>
</li>
```

### Add More Projects

Copy an existing project card and update:
- Project title
- Description
- Tech stack badges
- Links (demo and GitHub)
- Image

---

## 🐛 Troubleshooting

### Contact Form Not Working

1. Check Formspree configuration
2. Verify form ID is correct in both `script.js` and `index.html`
3. Check browser console for errors
4. Verify Formspree account is active

### Images Not Loading

1. Check image file paths are correct
2. Ensure images are in the correct folder
3. Check file permissions
4. Verify image file names match exactly (case-sensitive)

### Styling Issues

1. Clear browser cache
2. Check CSS file is linked correctly
3. Verify CSS variables are defined
4. Check for typos in class names

---

## 📚 Resources

- [Formspree Documentation](https://help.formspree.io/)
- [GitHub Pages Guide](https://pages.github.com/)
- [Netlify Documentation](https://docs.netlify.com/)
- [Image Optimization Tools](https://tinypng.com)

---

## 💡 Tips

1. **Performance**: Optimize images before uploading (use WebP format)
2. **SEO**: Update meta tags with your actual domain when deployed
3. **Analytics**: Consider adding Google Analytics after deployment
4. **Backup**: Keep backups of your code
5. **Updates**: Regularly update project descriptions and add new work

---

Need help? Check the main README.md or open an issue in your repository.

Happy coding! 🚀

