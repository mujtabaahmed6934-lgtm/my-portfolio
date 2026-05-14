# Mujtaba Ahmad Portfolio - Development Instructions

This is a premium AI engineer portfolio website built with modern technologies.

## Quick Start

### Prerequisites
- Node.js 16.x or higher
- npm or yarn

### Setup
1. Install dependencies: `npm install`
2. Run development server: `npm run dev`
3. Open http://localhost:3000 in your browser

### Build for Production
```bash
npm run build
npm start
```

## Project Structure

- `src/app/` - Next.js app directory (pages and layout)
- `src/components/` - React components for each section
- `src/hooks/` - Custom React hooks for animations
- `src/globals.css` - Global styles and animations
- `public/` - Static assets

## Key Technologies

- **Next.js 14** - React framework with SSR and SSG
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **GSAP** - Advanced animation library
- **Three.js** - 3D graphics library
- **TypeScript** - Type-safe JavaScript

## Customization Guide

### Add Personal Information

Edit these files to add your own information:

1. **Hero Section** - `src/components/Hero.tsx`
   - Update name, title, and subtitle
   - Change social media links
   - Update CTA buttons

2. **About Section** - `src/components/About.tsx`
   - Add your bio
   - Update stats

3. **Skills** - `src/components/Skills.tsx`
   - Add/remove skills
   - Update proficiency levels

4. **Projects** - `src/components/Projects.tsx`
   - Add your projects
   - Update tech stacks
   - Add GitHub and live demo links

5. **Experience** - `src/components/Experience.tsx`
   - Add your work experience
   - Update dates and descriptions

6. **Contact** - `src/components/Contact.tsx`
   - Update contact information
   - Add email and social links

### Customize Colors

Edit `tailwind.config.js` to change the color scheme:

```javascript
colors: {
  'neon-blue': '#00d4ff',      // Primary
  'neon-purple': '#b537f2',    // Secondary
  'neon-pink': '#ff006e',      // Accent
}
```

### Change Fonts

Update font imports in `tailwind.config.js` and `src/globals.css`

## Common Commands

```bash
# Development
npm run dev

# Production build
npm run build

# Start production server
npm start

# Linting
npm run lint

# Type checking
npx tsc --noEmit
```

## Deployment

### Vercel (Recommended)
1. Push to GitHub
2. Connect repository to Vercel
3. Deploy with one click

### Other Platforms
- Netlify: Connect GitHub repo
- AWS Amplify: Deploy via AWS
- Docker: Create containerized deployment

## Performance Tips

- Images are optimized automatically
- CSS is purged of unused styles
- Animations use GPU acceleration
- Code splitting is automatic

## Troubleshooting

### Port already in use
```bash
npm run dev -- -p 3001
```

### Clear Next.js cache
```bash
rm -rf .next
npm run dev
```

### TypeScript errors
```bash
npx tsc --noEmit
```

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion/)
- [GSAP](https://gsap.com/)

## License

Open source - use freely for personal and commercial projects

---

**Happy coding! 🚀**
