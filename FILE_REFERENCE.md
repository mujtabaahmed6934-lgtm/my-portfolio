# Project File Structure & Reference

Complete reference for all files in the portfolio project.

## 📁 Project Organization

```
portfolio/
├── src/
│   ├── app/
│   │   ├── layout.tsx              # Root layout with metadata
│   │   ├── page.tsx                # Main page (renders all sections)
│   │   └── globals.css             # Global styles and animations
│   ├── components/
│   │   ├── LoadingScreen.tsx       # Premium loading animation
│   │   ├── ParticleBackground.tsx  # Interactive particle effect
│   │   ├── AnimatedCursor.tsx      # Custom cursor with follower
│   │   ├── Navbar.tsx              # Navigation bar (sticky)
│   │   ├── Hero.tsx                # Landing hero section
│   │   ├── About.tsx               # About with stat cards
│   │   ├── Skills.tsx              # Skills with proficiency bars
│   │   ├── Projects.tsx            # Projects showcase cards
│   │   ├── Experience.tsx          # Work experience timeline
│   │   ├── Education.tsx           # Education timeline
│   │   ├── Certifications.tsx      # Certificates display
│   │   ├── Languages.tsx           # Language proficiency circles
│   │   ├── Interests.tsx           # Interests floating tags
│   │   ├── Contact.tsx             # Contact form + info
│   │   └── Footer.tsx              # Footer with back-to-top
│   └── hooks/
│       └── useAnimations.ts        # Custom animation hooks
├── public/                          # Static assets (favicon, etc)
├── .github/
│   └── copilot-instructions.md     # GitHub Copilot customization
├── .env.local                       # Environment variables
├── .eslintrc.json                  # ESLint configuration
├── .gitignore                       # Git ignore patterns
├── package.json                     # Dependencies and scripts
├── tsconfig.json                    # TypeScript configuration
├── next.config.js                   # Next.js configuration
├── tailwind.config.js               # Tailwind CSS theme
├── postcss.config.js                # PostCSS configuration
├── vercel.json                      # Vercel deployment config
├── README.md                         # Main documentation
├── QUICK_START.md                   # Quick start guide
├── DEPLOYMENT.md                    # Deployment instructions
├── ARCHITECTURE.md                  # Component architecture
└── FILE_REFERENCE.md                # This file

```

## 📄 File Descriptions

### Core Application Files

#### `src/app/layout.tsx`
- **Purpose**: Root layout component for all pages
- **Contains**: HTML structure, metadata, font imports
- **Modification**: Update meta title and description
- **Key Elements**: Head setup, body className

#### `src/app/page.tsx`
- **Purpose**: Main page that orchestrates all sections
- **Contains**: Component imports and arrangement
- **Modification**: Add/remove sections here
- **Key Pattern**: Framer Motion AnimatePresence wrapper

#### `src/globals.css`
- **Purpose**: Global styles and custom animations
- **Contains**: Keyframe animations, custom utilities
- **Modification**: Add custom CSS and animations
- **Key Sections**: Scrollbar, buttons, gradients, animations

### Components

#### Layout Components

##### `Navbar.tsx` (70 lines)
- Sticky navigation bar
- Mobile menu toggle
- Scroll detection
- Social navigation links
- **Customization**: Update company/initials, nav items

##### `Hero.tsx` (220 lines)
- Full-screen hero section
- Typing effect animation
- Profile image with glow
- Call-to-action buttons
- Social icons
- **Customization**: Name, title, profile image, buttons

##### `Footer.tsx` (130 lines)
- Footer with links
- Back-to-top button
- Social links
- Copyright information
- **Customization**: Company name, social links, year

#### Section Components

##### `About.tsx` (95 lines)
- Introduction section
- Animated stat cards
- Bio content
- **Customization**: Bio text, stats, icons

##### `Skills.tsx` (130 lines)
- Skill categories grid
- Skill tags with borders
- Proficiency bars with animations
- **Customization**: Skill names, categories, levels

##### `Projects.tsx` (165 lines)
- Project cards grid
- 3D tilt animation
- Tech stack badges
- GitHub/Live demo buttons
- **Customization**: Project data, links

##### `Experience.tsx` (120 lines)
- Timeline layout
- Experience entries
- Animated timeline line
- **Customization**: Job titles, companies, dates

##### `Education.tsx` (95 lines)
- Education timeline
- Degree information
- Styled cards
- **Customization**: Schools, degrees, dates

##### `Certifications.tsx` (90 lines)
- Certificate grid
- Icon animations
- Rotating on hover
- **Customization**: Certificate names, dates

##### `Languages.tsx` (115 lines)
- Language proficiency display
- SVG circular progress bars
- Animated percentages
- **Customization**: Languages, proficiency levels

##### `Interests.tsx` (80 lines)
- Floating animated tags
- Responsive layout
- Neon borders
- **Customization**: Interest names, icons

##### `Contact.tsx` (155 lines)
- Contact form (name, email, message)
- Contact info cards
- Form validation
- Success message
- **Customization**: Email address, social links

#### Special Components

##### `LoadingScreen.tsx` (100 lines)
- Initial loading animation
- Orbiting circles
- Progress bar
- Auto-disappear timing
- **Customization**: Duration, styling

##### `ParticleBackground.tsx` (140 lines)
- Canvas-based particle system
- Mouse interaction
- Line connections
- **Customization**: Particle count, colors, speed

##### `AnimatedCursor.tsx` (40 lines)
- Custom cursor elements
- Follower effect
- Neon glow
- **Customization**: Size, colors, glow

### Configuration Files

#### `package.json`
- **Contains**: Project name, version, dependencies
- **Scripts**: dev, build, start, lint
- **Key Dependencies**: Next.js, React, Tailwind, Framer Motion, GSAP
- **Modification**: Add new packages here

#### `tsconfig.json`
- **Contains**: TypeScript compiler options
- **Key**: Path aliases (@/*), strict mode
- **Modification**: Usually not needed

#### `next.config.js`
- **Contains**: Next.js configuration
- **Key**: React strict mode, image optimization
- **Modification**: Add custom Next.js features

#### `tailwind.config.js`
- **Purpose**: Customize Tailwind CSS
- **Key Sections**: Colors, animations, fonts, plugins
- **Modification**: Change colors here!

#### `postcss.config.js`
- **Purpose**: PostCSS plugins
- **Contains**: Tailwind CSS and Autoprefixer
- **Usually**: No modifications needed

#### `.env.local`
- **Purpose**: Environment variables
- **Access**: Variables starting with `NEXT_PUBLIC_` are available in browser
- **Modification**: Add your API keys here

#### `.eslintrc.json`
- **Purpose**: ESLint configuration
- **Extends**: Next.js recommended rules
- **Modification**: Add custom rules if needed

#### `.gitignore`
- **Purpose**: Files to exclude from Git
- **Contains**: node_modules, .next, .env files
- **Modification**: Add new patterns if needed

#### `vercel.json`
- **Purpose**: Vercel deployment configuration
- **Contains**: Build and dev commands
- **Modification**: Usually not needed

### Documentation Files

#### `README.md`
- **Purpose**: Main project documentation
- **Contains**: Overview, setup, deployment, customization guide
- **Audience**: All users

#### `QUICK_START.md`
- **Purpose**: Fast startup guide
- **Contains**: 5-step personalization process
- **Audience**: First-time users

#### `DEPLOYMENT.md`
- **Purpose**: Complete deployment guide
- **Contains**: Steps for Vercel, Netlify, AWS, Docker
- **Audience**: Ready to deploy

#### `ARCHITECTURE.md`
- **Purpose**: Technical documentation
- **Contains**: Component hierarchy, data flow, best practices
- **Audience**: Developers extending the project

#### `.github/copilot-instructions.md`
- **Purpose**: GitHub Copilot context
- **Contains**: Project setup and customization hints
- **Audience**: AI coding assistants

---

## 🎯 Quick Reference by Task

### I want to...

#### Change my name
→ Edit `src/components/Hero.tsx` line 95

#### Update my bio
→ Edit `src/components/About.tsx` line 76

#### Add a project
→ Edit `src/components/Projects.tsx` - add to projects array

#### Change colors
→ Edit `tailwind.config.js` - colors section

#### Change fonts
→ Edit `src/globals.css` line 1 (Google Fonts) or `tailwind.config.js` (fontFamily)

#### Add section
→ Create in `src/components/`, import in `src/app/page.tsx`

#### Remove section
→ Delete import from `src/app/page.tsx`

#### Update contact info
→ Edit `src/components/Contact.tsx` and `Footer.tsx`

#### Change loading time
→ Edit `src/components/LoadingScreen.tsx` line 10

#### Customize animations
→ Edit `src/globals.css` (keyframes) or component files

#### Add environment variables
→ Edit `.env.local`

#### Deploy
→ Follow `DEPLOYMENT.md`

---

## 📊 File Statistics

| Category | Files | Total Lines | Purpose |
|----------|-------|------------|---------|
| Components | 14 | ~1,600 | UI sections |
| Config | 6 | ~150 | Project setup |
| Docs | 4 | ~800 | Documentation |
| Styles | 1 | ~600 | Global CSS |
| Hooks | 1 | ~60 | Custom hooks |
| **Total** | **26** | **~3,210** | Complete portfolio |

---

## 🔄 Data Flow

```
App Entry
  ↓
LoadingScreen (2.5s) → Page Content
  ↓
ParticleBackground (Canvas)
AnimatedCursor (DOM)
Navbar (Sticky)
  ↓
Sections (with scroll animations)
  └─ Hero → About → Skills → Projects → Experience
     → Education → Certifications → Languages
     → Interests → Contact → Footer
  ↓
Footer (with back-to-top)
```

---

## 📦 Dependency Map

```
Next.js 14
  ├─ React 18
  ├─ Tailwind CSS
  │  ├─ PostCSS
  │  └─ Autoprefixer
  ├─ Framer Motion (animations)
  ├─ GSAP (advanced animations)
  └─ Three.js (3D capability)

TypeScript (development)
  ├─ @types packages
  ├─ ESLint
  └─ Tailwind CSS types
```

---

## 🚀 Performance Files

- **Optimized automatically**:
  - Images: Next.js Image optimization
  - CSS: Tailwind CSS purging
  - Code: Automatic splitting by Next.js
  - Animations: GPU acceleration by Framer Motion

- **Configuration**:
  - `next.config.js`: Build optimization
  - `tailwind.config.js`: CSS optimization
  - `tsconfig.json`: Type checking

---

## 📝 Version Control Files

- `.git/` - Git repository data
- `.gitignore` - Files to ignore
- `.github/` - GitHub specific files (Copilot config)

---

## 🔐 Sensitive Files

These should NOT be committed (see `.gitignore`):
- `.env.local` - Local environment variables
- `node_modules/` - Dependencies
- `.next/` - Build output
- `npm-debug.log` - Debug logs

---

## 📱 Static Assets

Place in `public/` folder:
- `favicon.ico` - Browser tab icon
- Images for projects
- Downloadable CV/resume

Currently: `public/` is empty (uses emojis instead)

---

## 🔍 How to Find Things

| Looking for... | File |
|---|---|
| Main code | `src/app/page.tsx` |
| Styling | `src/globals.css` or component `className` |
| Component structure | `ARCHITECTURE.md` |
| Setup instructions | `QUICK_START.md` or `README.md` |
| Deployment | `DEPLOYMENT.md` |
| Colors | `tailwind.config.js` |
| Animations | `src/globals.css` or components |
| TypeScript types | Check component props |

---

## 📚 Related Documentation

- [README.md](./README.md) - Project overview
- [QUICK_START.md](./QUICK_START.md) - Getting started
- [DEPLOYMENT.md](./DEPLOYMENT.md) - Deploy instructions
- [ARCHITECTURE.md](./ARCHITECTURE.md) - Technical details
- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)

---

**Last Updated**: 2024
**Maintained by**: Mujtaba Ahmad Portfolio Project
