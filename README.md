# Joel Nkonye - Portfolio Website

A modern, responsive portfolio website showcasing my work as a Frontend Developer and UI/UX Enthusiast.

## 🚀 Features

- **Responsive Design**: Fully responsive layout that works on all devices
- **Modern UI/UX**: Clean, professional design with smooth animations
- **Performance Optimized**: Fast loading times and optimized assets
- **Accessibility**: WCAG 2.1 compliant with proper ARIA labels
- **SEO Optimized**: Meta tags, structured data, and semantic HTML
- **Interactive Contact Form**: With validation and Formspree integration
- **Smooth Scrolling**: Enhanced navigation experience
- **Mobile-First**: Designed with mobile devices in mind

## 🛠️ Technologies Used

- HTML5
- CSS3 (with CSS Variables, Grid, Flexbox)
- JavaScript (Vanilla JS)
- [AOS](https://michalsnik.github.io/aos/) - Animate On Scroll Library
- [Spline](https://spline.design/) - 3D Graphics
- [Font Awesome](https://fontawesome.com/) - Icons

## 📁 Project Structure

```
My Portfolio/
├── index.html          # Main HTML file
├── style.css           # Stylesheet with CSS variables
├── script.js           # JavaScript functionality
├── favicon.ico         # Site favicon
├── PORTFOLIO_IMPROVEMENTS.md  # Documentation of improvements
├── README.md           # This file
├── robots.txt          # SEO robots file
└── .gitignore         # Git ignore file
```

## 🚀 Getting Started

### Local Development

1. Clone or download this repository
2. Open `index.html` in your web browser
3. That's it! No build process required.

### Using a Local Server (Recommended)

For better development experience, use a local server:

**Using Python:**
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

**Using Node.js (http-server):**
```bash
npx http-server
```

**Using VS Code Live Server:**
- Install "Live Server" extension
- Right-click on `index.html` and select "Open with Live Server"

Then open `http://localhost:8000` in your browser.

## 📝 Configuration

### Contact Form Setup (Formspree)

1. Sign up for a free account at [Formspree.io](https://formspree.io)
2. Create a new form
3. Copy your form ID (e.g., `abc123xyz`)
4. Open `script.js` and update:
   ```javascript
   const FORMSPREE_ENABLED = true;
   const FORMSPREE_ENDPOINT = 'https://formspree.io/f/YOUR_FORMSPREE_ID';
   ```
   Replace `YOUR_FORMSPREE_ID` with your actual form ID.
5. Also update the `action` attribute in `index.html`:
   ```html
   <form action="https://formspree.io/f/YOUR_FORMSPREE_ID" method="POST">
   ```

### Customization

#### Update Personal Information

1. **Meta Tags**: Update in `index.html` `<head>` section
2. **Contact Info**: Update social links in the contact section
3. **Projects**: Replace placeholder images and update project details
4. **Skills**: Add or remove skills as needed
5. **Experience**: Update work history in the experience section

#### Project Images

Replace placeholder images with your actual project screenshots:

1. Add your images to the project folder
2. Update image `src` attributes in `index.html`
3. Recommended image size: 1200x800px (2:3 ratio)
4. Use WebP format for better performance

#### Color Scheme

Colors are defined as CSS variables in `style.css`:

```css
:root {
    --primary-color: #0084ff;
    --secondary-color: #7f42a7;
    /* ... more colors */
}
```

Change these values to match your brand.

## 🌐 Deployment

### GitHub Pages

1. Push your code to a GitHub repository
2. Go to repository Settings → Pages
3. Select the branch and folder (usually `main` and `/`)
4. Your site will be live at `https://username.github.io/repository-name`

### Netlify

1. Drag and drop your project folder to [Netlify Drop](https://app.netlify.com/drop)
2. Or connect your GitHub repository
3. Your site will be deployed automatically

### Vercel

1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in your project directory
3. Follow the prompts

### Other Platforms

This is a static site and can be deployed to any static hosting service:
- Cloudflare Pages
- AWS S3 + CloudFront
- Firebase Hosting
- Surge.sh

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🎨 Design Features

- **Glassmorphism**: Modern glass-morphism effects
- **Gradient Animations**: Animated gradient borders
- **Smooth Transitions**: CSS transitions and transforms
- **3D Elements**: Spline 3D viewer integration
- **Responsive Images**: Lazy loading and responsive images

## 🔧 Performance Optimizations

- Lazy loading for images
- Optimized animations with `will-change`
- CSS custom properties for efficient theming
- Minimal JavaScript footprint
- Intersection Observer for performance

## ♿ Accessibility

- Semantic HTML5 elements
- ARIA labels and roles
- Keyboard navigation support
- Skip to main content link
- Focus indicators
- Screen reader friendly
- WCAG 2.1 AA compliance

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 📧 Contact

- **Email**: nkonyejoel@gmail.com
- **LinkedIn**: [Joel Nkonye](https://www.linkedin.com/in/joel-nkonye-7b528337a/)
- **Twitter**: [@Joel_Nkonye](https://x.com/Joel_Nkonye)

## 🙏 Credits

- Background Image: [Unsplash](https://unsplash.com)
- Icons: [Font Awesome](https://fontawesome.com)
- Animations: [AOS Library](https://michalsnik.github.io/aos/)
- 3D Graphics: [Spline](https://spline.design/)

---

Built with ❤️ by Joel Nkonye

# My-Portfoilo
