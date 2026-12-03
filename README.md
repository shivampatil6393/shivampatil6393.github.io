# Shivam Raghunath Patil — Personal Portfolio

A premium, award-winning personal portfolio website built with React, TypeScript, Vite, Tailwind CSS, GSAP, and Framer Motion. Features cinematic loading experience, smooth scrolling, custom cursor, magnetic interactions, and editorial design aesthetics.

## ✨ Features

- **Cinematic Loading Screen** — Animated SP monogram, progress counter, typography reveal, curtain transition
- **Editorial Hero Section** — Oversized typography, portrait integration, parallax effects, availability badge
- **Interactive Project Gallery** — Horizontal scrolling on desktop, vertical on mobile, case study modals
- **Skills Visualization** — Tools and technical topics by category
- **Animated Timeline** — Education, with support for confirmed internships and certificates
- **Athletics Section** — Photography gallery with modal viewer
- **Creative Process** — 5-stage sticky scroll animation
- **Contact Form** — Formspree integration with validation
- **Custom Cursor** — Magnetic buttons, follower effect (desktop only)
- **Smooth Scrolling** — Lenis integration with GSAP ScrollTrigger
- **Reduced Motion Support** — Respects `prefers-reduced-motion`
- **Fully Responsive** — Mobile-first, works on all devices
- **SEO Optimized** — Meta tags, Open Graph, JSON-LD, sitemap, robots.txt
- **Performance Focused** — Optimized assets, lazy loading, code splitting

## 🛠 Tech Stack

- **Framework**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS
- **Animation**: GSAP + ScrollTrigger, Framer Motion, Lenis
- **Icons**: Lucide React
- **3D**: Three.js + React Three Fiber (where meaningful)
- **Deployment**: GitHub Pages / Netlify / Vercel / Render

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/shivampatil6393/portfolio.git
cd portfolio

# Install dependencies
npm install

# Start development server
npm run dev
```

### Available Scripts

```bash
npm run dev       # Start development server
npm run build     # Build for production
npm run preview   # Preview production build
npm run lint      # Run ESLint
```

## 📁 Project Structure

```
portfolio/
├── public/
│   ├── assets/
│   │   ├── images/
│   │   │   ├── projects/       # Project thumbnails & case study images
│   │   │   ├── athletics/      # Athletics photography
│   │   │   ├── certificates/   # Certificate images
│   │   │   ├── portrait.svg    # Hero portrait placeholder
│   │   │   └── about-photo.svg # About section photo placeholder
│   │   └── resume/             # Resume PDF
│   ├── favicon.svg
│   ├── site.webmanifest
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/             # React components
│   │   ├── Navigation.tsx
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Projects.tsx
│   │   ├── Skills.tsx
│   │   ├── Education.tsx
│   │   ├── Athletics.tsx
│   │   ├── Process.tsx
│   │   ├── Contact.tsx
│   │   ├── Footer.tsx
│   │   ├── LoadingScreen.tsx
│   │   ├── CustomCursor.tsx
│   │   ├── ScrollProgress.tsx
│   │   └── SPMonogram.tsx
│   ├── hooks/                  # Custom React hooks
│   │   ├── useLenis.ts
│   │   ├── useReducedMotion.ts
│   │   ├── useIntersectionObserver.ts
│   │   └── useCustomCursor.ts
│   ├── utils/                  # Utility functions
│   │   ├── animations.ts
│   │   └── email.ts
│   ├── data/                   # Portfolio data (EDIT THIS)
│   │   └── portfolio.ts
│   ├── types/                  # TypeScript types
│   │   └── index.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── tailwind.config.js
├── postcss.config.js
├── tsconfig.json
├── vite.config.ts
└── package.json
```

## 🎨 Customization

### Personal Data

Edit `src/data/portfolio.ts` to update:

- Personal information (name, title, contacts, bio)
- Projects (add/remove/modify case studies)
- Skills (categories and technologies)
- Education & internships
- Certifications
- Athletics achievements & photos
- Creative process steps
- Contact information

### Images

Replace placeholder SVGs in `public/assets/images/` with your actual photos:

1. **Portrait** (Hero): `public/assets/images/portrait.webp` (recommended: 600x800, WebP)
2. **About Photo**: `public/assets/images/about-photo.webp` (recommended: 800x600, WebP)
3. **Project Thumbnails**: `public/assets/images/projects/{project-id}-thumb.webp`
4. **Project Case Study Images**: `public/assets/images/projects/{project-id}-{1,2,3}.webp`
5. **Athletics Photos**: `public/assets/images/athletics/javelin-{1-6}.webp`
6. **Certificates**: `public/assets/images/certificates/{cert-id}.webp`
7. **Resume**: `public/assets/resume/shivam-patil-resume.pdf`

### Styling

Customize the design system in `tailwind.config.js`:

- Colors (primary, accent gold/copper, backgrounds)
- Typography (font families, sizes, line heights)
- Spacing scale
- Animations
- Breakpoints

### Fonts

The portfolio uses Google Fonts (loaded in `index.css`):
- **Display**: Space Grotesk
- **Body**: Inter
- **Mono**: JetBrains Mono

To change fonts, update the `@import` in `src/index.css` and `tailwind.config.js`.

## 🖼 Image Optimization

For best performance:

1. Convert images to **WebP** or **AVIF** format
2. Use appropriate dimensions:
   - Hero portrait: 600×800px
   - Project thumbnails: 800×600px
   - Case study images: 1200×900px
   - Athletics: 600×800px
   - Certificates: 800×600px
3. Compress with tools like:
   - `sharp` (Node.js)
   - `imagemin` + `imagemin-webp`
   - Online: squoosh.app, cloudconvert.com
4. Use the `<picture>` element for format fallbacks (already implemented in components)

## 🌐 Deployment

### GitHub Pages (Recommended)

1. Push to GitHub
2. Enable GitHub Pages in repository settings
3. Set source to "GitHub Actions"
4. Add this workflow (`.github/workflows/deploy.yml`):

```yaml
name: Deploy to GitHub Pages
on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
      - run: npm ci
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: ./dist

  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - uses: actions/deploy-pages@v4
        id: deployment
```

### Netlify

1. Connect repository to Netlify
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Add `_redirects` file in `public/`:
```
/*    /index.html   200
```

### Vercel

1. Import the repository in Vercel and select the portfolio project root.
2. Use Node.js 24.x. `vercel.json` sets the Vite framework preset, `npm run build`, and the `dist` output directory.
3. Optionally set `VITE_FORMSPREE_ENDPOINT` in Vercel before deploying to enable direct form submissions. Without it, the form opens an email draft.
4. If Vercel becomes the primary public host, replace the existing GitHub Pages URLs in the canonical and social metadata (`index.html`), `public/robots.txt`, and `public/sitemap.xml` with the final production URL.

### Render

1. Create new Static Site
2. Build command: `npm run build`
3. Publish directory: `dist`

## ♿ Accessibility

- Semantic HTML5 structure
- ARIA labels and roles
- Keyboard navigation support
- Focus management
- Reduced motion support
- Color contrast compliance (WCAG AA)
- Screen reader friendly

## 🔧 Configuration

### Environment Variables

Create `.env.local` for local development:

```env
VITE_FORMSPREE_ENDPOINT=your-formspree-endpoint
VITE_GA_ID=your-google-analytics-id
```

Without `VITE_FORMSPREE_ENDPOINT`, the validated contact form opens a draft in the visitor’s email app rather than claiming to send the message.

### Formspree Setup

1. Create a form at [formspree.io](https://formspree.io)
2. Copy your form endpoint
3. Set `VITE_FORMSPREE_ENDPOINT` to the full form URL (for example, `https://formspree.io/f/your-id`) in `.env.local` or your build environment.
4. Rebuild the site.

## 📝 License

MIT License — feel free to use this as a template for your own portfolio.

## 🙏 Acknowledgments

- Design inspiration: [leandropuca.it](https://www.leandropuca.it/)
- Fonts: Google Fonts (Space Grotesk, Inter, JetBrains Mono)
- Icons: Lucide React
- Animation: GSAP, Framer Motion, Lenis
- Icons in loading screen: Custom SP monogram SVG

---

Built with discipline. Driven by ambition. 🏃‍♂️💻