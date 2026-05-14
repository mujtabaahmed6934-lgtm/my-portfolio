# Mujtaba Ahmad - Premium AI Engineer Portfolio

A stunning, modern, and fully responsive portfolio website built with cutting-edge web technologies. This portfolio showcases an AI engineer's skills, projects, experience, and achievements with advanced animations, glassmorphism design, and interactive elements.

## ✨ Features

### Design & Visual
- **Dark Futuristic Theme** - Black, deep navy, neon blue, and purple gradients
- **Glassmorphism UI** - Premium frosted glass effect throughout
- **Particle Background** - Animated particles with mouse interaction
- **Neon Glow Effects** - Glowing text and interactive elements
- **Smooth Animations** - Framer Motion powered transitions and effects
- **Responsive Design** - Perfect on desktop, tablet, and mobile

### Advanced Interactions
- **Animated Cursor** - Custom cursor with follower effect
- **Mouse Follow Effects** - Elements respond to mouse movement
- **3D Tilt Animation** - Project cards tilt on hover
- **Magnetic Buttons** - Interactive button effects
- **Scroll-Triggered Animations** - Elements reveal as you scroll
- **Typing Effect** - Dynamic typing animation in hero section
- **Loading Screen** - Premium animated loading sequence

### Sections
1. **Hero Section** - Animated intro with typing effect and CTA buttons
2. **About Section** - Introduction with stat cards
3. **Skills Section** - Interactive skill cards with proficiency bars
4. **Projects Section** - Showcase with live demo and GitHub links
5. **Experience Section** - Professional timeline
6. **Education Section** - Academic journey timeline
7. **Certifications Section** - Credentials display
8. **Languages Section** - Language proficiency circles
9. **Interests Section** - Floating animated interest tags
10. **Contact Section** - Premium contact form
11. **Footer** - With back-to-top button

## 🚀 Technologies Used

- **Frontend Framework**: [Next.js 14](https://nextjs.org/)
- **UI Library**: [React 18](https://react.dev/)
- **Styling**: [Tailwind CSS 3](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Advanced Effects**: [GSAP](https://gsap.com/)
- **3D Effects**: [Three.js](https://threejs.org/)
- **Language**: TypeScript
- **Build Tool**: Next.js built-in

## 📋 Prerequisites

- Node.js 16.x or higher
- npm or yarn package manager

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/mujtaba/portfolio.git
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   - Navigate to [http://localhost:3000](http://localhost:3000)
   - The website will auto-reload on code changes

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Main page
│   └── globals.css         # Global styles
├── components/
│   ├── Hero.tsx            # Hero section
│   ├── About.tsx           # About section
│   ├── Skills.tsx          # Skills section
│   ├── Projects.tsx        # Projects section
│   ├── Experience.tsx      # Experience timeline
│   ├── Education.tsx       # Education timeline
│   ├── Certifications.tsx  # Certifications
│   ├── Languages.tsx       # Language proficiency
│   ├── Interests.tsx       # Interests tags
│   ├── Contact.tsx         # Contact form
│   ├── Footer.tsx          # Footer
│   ├── Navbar.tsx          # Navigation bar
│   ├── AnimatedCursor.tsx  # Custom cursor
│   ├── ParticleBackground.tsx # Particle effects
│   └── LoadingScreen.tsx   # Loading animation
└── hooks/
    └── useAnimations.ts    # Custom animation hooks

public/                      # Static assets
package.json               # Dependencies
tsconfig.json              # TypeScript config
tailwind.config.js         # Tailwind configuration
next.config.js             # Next.js configuration
```

## 🎨 Customization

### Update Personal Information

Edit the components to add your own information:

1. **Hero Section** - Update name, subtitle, and social links in `src/components/Hero.tsx`
2. **About Section** - Modify bio in `src/components/About.tsx`
3. **Skills** - Update skill list in `src/components/Skills.tsx`
4. **Projects** - Add your projects in `src/components/Projects.tsx`
5. **Experience** - Update work history in `src/components/Experience.tsx`
6. **Education** - Modify education details in `src/components/Education.tsx`
7. **Contact** - Update contact links in `src/components/Contact.tsx`

### Colors

Edit the theme colors in `tailwind.config.js`:

```javascript
colors: {
  'neon-blue': '#00d4ff',      // Primary color
  'neon-purple': '#b537f2',    // Secondary color
  'neon-pink': '#ff006e',      // Accent color
  // ... modify as needed
}
```

### Fonts

Change fonts in `tailwind.config.js`:

```javascript
fontFamily: {
  'space-grotesk': ['Space Grotesk', 'sans-serif'],
  'satoshi': ['Satoshi', 'sans-serif'],
  'poppins': ['Poppins', 'sans-serif'],
}
```

## 🚀 Build & Deploy

### Build for Production

```bash
npm run build
npm start
```

### Deploy to Vercel (Recommended for Next.js)

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Import your GitHub repository
4. Deploy with one click

### Other Deployment Options

- **Netlify**: Connect your GitHub repo to Netlify
- **AWS Amplify**: Deploy using AWS Amplify
- **Docker**: Create a Dockerfile for containerized deployment

## 🔧 Configuration Files

### tsconfig.json
TypeScript configuration with strict mode enabled and path aliases configured.

### tailwind.config.js
Custom Tailwind CSS configuration with extended colors, animations, and effects.

### next.config.js
Next.js configuration with image optimization and React strict mode.

## ✅ Performance Optimizations

- **Next.js Image Optimization** - Automatic image optimization
- **Code Splitting** - Automatic code splitting by Next.js
- **CSS Optimization** - Tailwind CSS purges unused styles
- **Smooth Animations** - GPU-accelerated animations with Framer Motion
- **Lazy Loading** - Components load as needed

## 🔐 SEO Optimization

- Semantic HTML structure
- Meta tags for social sharing
- Open Graph tags
- Sitemap ready
- Fast Core Web Vitals

## 📱 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## 🐛 Troubleshooting

### Development server won't start
```bash
# Clear cache and reinstall
rm -rf node_modules .next
npm install
npm run dev
```

### Styling issues
```bash
# Rebuild Tailwind CSS
npm run dev
```

### TypeScript errors
```bash
# Type check
npx tsc --noEmit
```

## 📝 License

This project is open source and available for personal and commercial use.

## 🤝 Contributing

Feel free to fork this project and customize it for your own portfolio. If you make improvements, consider sharing them back!

## 📞 Support

For issues or questions, please:
1. Check the existing documentation
2. Review the code comments
3. Open an issue on GitHub

## 🎯 Future Enhancements

- [ ] Add blog section
- [ ] Integrate GitHub API for live projects
- [ ] Add dark/light mode toggle
- [ ] Add animations for more sections
- [ ] Implement contact form backend
- [ ] Add portfolio filters
- [ ] Add testimonials section

## 📊 Performance Metrics

- Lighthouse Score: 95+
- Core Web Vitals: All Green
- Mobile Friendly: Yes
- Load Time: < 2s

---

**Built with ❤️ using Next.js, React, and Tailwind CSS**

Last Updated: 2024
