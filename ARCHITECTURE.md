# Component Architecture Guide

## Overview

This portfolio uses a modular component-based architecture with React and Next.js. Each major section has its own dedicated component with individual animations and interactions.

## Component Hierarchy

```
App (page.tsx)
├── LoadingScreen
├── ParticleBackground
├── AnimatedCursor
├── Navbar
└── Main Content
    ├── Hero
    ├── About
    ├── Skills
    ├── Projects
    │   ├── ProjectCard (repeated)
    ├── Experience
    ├── Education
    ├── Certifications
    ├── Languages
    ├── Interests
    ├── Contact
    └── Footer
```

## Component Details

### LoadingScreen
**Purpose**: Premium animated loading sequence  
**Duration**: 2.5 seconds  
**Features**: 
- Orbiting circles animation
- Progress bar
- Gradient background

### ParticleBackground
**Purpose**: Interactive particle effect canvas  
**Features**:
- Mouse tracking
- Particle physics
- Line connections
- Responsive sizing

### AnimatedCursor
**Purpose**: Custom cursor with follower effect  
**Features**:
- Smooth tracking
- Neon glow
- Follower orb

### Navbar
**Purpose**: Navigation and branding  
**Features**:
- Sticky/glass morphism on scroll
- Mobile hamburger menu
- Smooth animations
- Responsive design

### Hero
**Purpose**: Landing section with immediate impact  
**Features**:
- Typing effect animation
- Profile image with glow
- CTA buttons
- Scroll indicator
- Social icons

### About
**Purpose**: Introduction and stats  
**Features**:
- Animated stat cards
- Glass morphism cards
- Content grid layout

### Skills
**Purpose**: Display technical abilities  
**Features**:
- Skill category cards
- Animated tags
- Proficiency bars with animations
- Hover effects

### Projects
**Purpose**: Showcase of work  
**Features**:
- 3D tilt effect on cards
- Tech stack badges
- Live demo and GitHub buttons
- Animated borders

### Experience
**Purpose**: Professional timeline  
**Features**:
- Animated timeline line
- Staggered item animation
- Timeline dots with icons
- Alternating layout

### Education
**Purpose**: Academic journey  
**Features**:
- Timeline cards
- Colored left border
- Icon animations
- Hover scale effects

### Certifications
**Purpose**: Credentials display  
**Features**:
- Grid layout
- Icon rotation on hover
- Animated borders
- Scale animations

### Languages
**Purpose**: Language proficiency  
**Features**:
- SVG circular progress bars
- Smooth animations
- Percentage display
- Responsive grid

### Interests
**Purpose**: Passion areas  
**Features**:
- Floating animated tags
- Neon borders
- Hover effects
- Icon with text

### Contact
**Purpose**: Communication channel  
**Features**:
- Contact info cards
- Form with validation
- Animated inputs
- Success message
- Social links

### Footer
**Purpose**: Closing section  
**Features**:
- Back-to-top button
- Social links
- Copyright info
- Animated top line

## Custom Hooks

### useAnimations
Location: `src/hooks/useAnimations.ts`

**useMouseFollow**
- Tracks mouse position
- Used for interactive effects

**useTilt**
- 3D tilt effect on hover
- Perspective transformation
- Used for project cards

**useScrollReveal**
- Triggers animation on scroll into view
- Intersection Observer API
- Used throughout all sections

## Styling System

### Tailwind CSS
- Custom color palette (neon-blue, neon-purple, neon-pink)
- Custom animations (float, glow, shimmer, etc.)
- Glass morphism utilities

### Global CSS (globals.css)
- Custom keyframe animations
- Scrollbar styling
- Button styles
- Glass morphism effects
- Gradient animations
- Loading skeletons

## Animation Libraries

### Framer Motion
- Used for: Component animations, page transitions
- Key features: `motion` components, variants, gestures
- Installed: v10.16.16

### GSAP
- Used for: Complex scroll animations (when needed)
- Key features: Timeline control, ScrollTrigger
- Installed: v3.12.2

### Three.js
- Used for: 3D effects (future enhancement)
- Can integrate for advanced visual effects
- Installed: r160

## Data Flow

```
Props Flow:
Parent Component → Child Component(s) → UI Elements

State Management:
- Local state for form handling (Contact)
- Global animations via Framer Motion
- No external state management needed

Styling:
Tailwind CSS classes + inline Framer Motion styles
```

## Performance Considerations

1. **Image Optimization**: Next.js Image component recommended
2. **Code Splitting**: Automatic via Next.js
3. **Animation Performance**: GPU-accelerated via Framer Motion
4. **Responsive Images**: Tailwind responsive classes
5. **CSS Purging**: Automatic with Tailwind

## Extending the Portfolio

### Adding a New Section

1. Create component in `src/components/NewSection.tsx`
2. Implement scroll reveal hook
3. Import in `src/app/page.tsx`
4. Add to render output
5. Update navbar links

### Adding New Animations

1. Define in Framer Motion variants
2. Use `animate`, `whileHover`, `whileTap` props
3. Or add custom keyframes to `globals.css`
4. Apply via Tailwind or inline styles

### Integrating Backend

1. Create API routes in `src/app/api/`
2. Use fetch or axios for requests
3. Handle loading and error states
4. Update form components

## Best Practices

1. **Component Size**: Keep components under 300 lines
2. **Prop Drilling**: Use context for deeply nested props
3. **Re-renders**: Use React.memo for expensive components
4. **Performance**: Use useCallback for event handlers
5. **Accessibility**: Add ARIA labels where needed
6. **TypeScript**: Always type props and state

## Browser DevTools Tips

1. Disable animations for testing: DevTools → Rendering → Paint flashing
2. Check performance: Lighthouse tab
3. Debug animations: Framer Motion DevTools (browser extension)
4. Responsive design: Device toolbar (Ctrl+Shift+M)

---

For more details on specific technologies, refer to their official documentation.
