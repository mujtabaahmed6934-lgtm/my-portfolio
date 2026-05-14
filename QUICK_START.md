# Quick Start Guide

Get your premium portfolio up and running in minutes!

## 1️⃣ Initial Setup (5 minutes)

### Install Dependencies
```bash
npm install
```

### Start Development Server
```bash
npm run dev
```

### Visit Your Portfolio
Open [http://localhost:3000](http://localhost:3000) in your browser. You should see:
- ✨ Loading animation (2.5 seconds)
- 🎨 Full-screen hero section
- 🔵 Neon blue particle background
- 📱 Responsive mobile view

## 2️⃣ Personalization (15-20 minutes)

### Update Your Information

#### A. Hero Section
**File**: `src/components/Hero.tsx`

Find and replace:
```typescript
// Line 95
<motion.h1 ...>
  Mujtaba Ahmad  // Change to your name
</motion.h1>

// Line 101
<motion.p ...>
  AI Engineer | BS Artificial Intelligence Student  // Update your title
</motion.p>
```

#### B. About Section
**File**: `src/components/About.tsx`

Update the about text:
```typescript
// Lines 76-87 - Replace with your bio
"I'm a 2nd semester AI student at Pak Austria Fachhochschule..."
```

#### C. Skills
**File**: `src/components/Skills.tsx`

Replace the `skillCategories` array with your skills.

#### D. Projects
**File**: `src/components/Projects.tsx`

Update the `projects` array with your projects. Each project needs:
```typescript
{
  id: 1,
  title: 'Your Project Title',
  description: 'Project description',
  tech: ['Python', 'React', 'etc'],
  github: 'https://github.com/...',
  live: 'https://demo.com',
  icon: '📊',
}
```

#### E. Contact
**File**: `src/components/Contact.tsx`

Update email and social links:
```typescript
// Lines 94-105
[
  {
    icon: '📧',
    label: 'Email',
    value: 'your@email.com',  // Change this
    href: 'mailto:your@email.com',  // And this
  },
  // ... update others
]
```

#### F. Navbar
**File**: `src/components/Navbar.tsx`

Update your initials in logo:
```typescript
// Line 39
<span className="gradient-text">Y</span>  // Your initial
<span className="text-neon-blue">.N</span>  // Your other initial
```

### Test Your Changes
The dev server auto-reloads. Just save and check the browser!

## 3️⃣ Customize Colors (5 minutes)

**File**: `tailwind.config.js`

Change the color scheme:
```javascript
colors: {
  'neon-blue': '#00d4ff',       // Change to your primary
  'neon-purple': '#b537f2',     // Change to your secondary
  'neon-pink': '#ff006e',       // Change to your accent
}
```

## 4️⃣ Customize Fonts (3 minutes)

**File**: `src/globals.css` (line 1)

Replace font URLs or use local fonts:
```css
@import url('https://fonts.googleapis.com/css2?family=YourFont:wght@300;400;500;600;700&display=swap');
```

## 5️⃣ Add Social Links

Update social icons in:

1. **Hero Section** - `src/components/Hero.tsx` (line 131)
2. **Contact Section** - `src/components/Contact.tsx` (line 94)
3. **Footer** - `src/components/Footer.tsx` (line 65)

Pattern:
```typescript
{
  icon: '🔗',  // Emoji or icon
  label: 'GitHub',
  href: 'https://github.com/your-username',
}
```

## 🚀 Deployment

### Deploy to Vercel (Recommended - 2 minutes)

1. Push your code to GitHub
2. Go to [https://vercel.com](https://vercel.com)
3. Click "New Project"
4. Select your portfolio repository
5. Click "Deploy"

That's it! Your portfolio is live! ✨

### Alternative: Deploy to Netlify

1. Install Netlify CLI: `npm install -g netlify-cli`
2. Run: `netlify deploy --prod`
3. Or connect via GitHub on [https://netlify.com](https://netlify.com)

## 📝 Common Customizations

### Change Loading Screen Time
**File**: `src/components/LoadingScreen.tsx` (line 10)
```typescript
const timer = setTimeout(() => setIsLoading(false), 2500);  // 2500ms
```

### Disable Particle Background
**File**: `src/app/page.tsx` (line 20)
```typescript
{/* <ParticleBackground /> */}  // Comment it out
```

### Change Font Size
**File**: `tailwind.config.js` - Add to extend:
```javascript
fontSize: {
  'xs': '0.75rem',
  'sm': '0.875rem',
  // ...
}
```

### Add Custom Animations
**File**: `tailwind.config.js` - Add to keyframes:
```javascript
keyframes: {
  'my-animation': {
    '0%': { opacity: '0' },
    '100%': { opacity: '1' },
  }
}
```

## 🔧 Environment Variables

**File**: `.env.local`

Optional configurations:
```
NEXT_PUBLIC_SITE_URL=https://yoursite.com
NEXT_PUBLIC_EMAIL_SERVICE=your-service
```

## 📦 Build for Production

```bash
npm run build
npm start
```

Or deploy directly to Vercel for zero-config deployment!

## ✅ Checklist Before Deployment

- [ ] Updated name and title
- [ ] Added your projects
- [ ] Updated contact information
- [ ] Changed colors (optional)
- [ ] Updated social links
- [ ] Tested on mobile
- [ ] Tested all links
- [ ] Run `npm run lint` (no errors)

## 🆘 Troubleshooting

### Port 3000 Already in Use
```bash
npm run dev -- -p 3001
```

### Styles Not Updating
```bash
# Clear cache and rebuild
rm -rf .next
npm run dev
```

### Build Fails
```bash
# Check for TypeScript errors
npx tsc --noEmit

# Clear everything and reinstall
rm -rf node_modules .next
npm install
npm run build
```

## 📚 Next Steps

1. **Customize everything** to match your style
2. **Add more projects** as you build them
3. **Update content regularly** to keep it fresh
4. **Share your portfolio** with the world!
5. **Consider adding**: Blog, GitHub integration, testimonials

## 💡 Pro Tips

1. **Use emoji** for visual interest throughout
2. **Keep sections short** - people scan, not read
3. **Update projects regularly** - show your latest work
4. **Test on mobile** - most visitors use phones
5. **Use Google Lighthouse** - aim for 95+ score
6. **Add your own flair** - make it unique!

## 🎓 Learning Resources

- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Framer Motion Guide](https://www.framer.com/motion/)
- [React Hooks Guide](https://react.dev/reference/react)

---

**You're all set! 🎉 Happy building!**

Questions? Check the README.md or ARCHITECTURE.md for more details.
