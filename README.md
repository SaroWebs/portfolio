## Sarowar Alam — Portfolio

Production-grade Next.js 14 (App Router) portfolio for Sarowar Alam, showcasing 10+ years of full-stack work across Laravel, React, PWAs, and scalable e-commerce.

### Tech Stack
- Next.js 14 · React 19 · TypeScript
- Tailwind CSS v4 · Framer Motion · react-icons
- next-themes (dark mode) · next-pwa (offline-ready)

### Structure
- `app/` — App Router pages for home, about, projects, and contact
- `components/` — Hero, Projects, Experience, Skills, ContactForm, Navbar, etc.
- `lib/data.ts` — Single source of truth for personal details, experience, projects, skills, and marketing copy
- `public/` — Icons, PWA manifest, resume placeholder, Open Graph image, and project screenshots

### Getting Started
```bash
npm install
npm run dev
# visit http://localhost:3000
```

### Environment Variables
| Name | Purpose |
| --- | --- |
| `NEXT_PUBLIC_FORMSPREE_ENDPOINT` | Formspree POST endpoint for the contact form. Required for production submissions. |

Without the endpoint the contact form will show an error banner prompting configuration.

### Available Scripts
- `npm run dev` – local development with hot reload
- `npm run build` – Next.js production build (includes PWA artifacts)
- `npm run start` – serve the production build
- `npm run lint` – ESLint (Next.js config)

### Deployment (Vercel)
1. Push the repo to GitHub (recommended: `SaroWebs/portfolio`)
2. Import into Vercel → Framework preset “Next.js”
3. Build Command `npm run build`, Output `.next`
4. Configure environment variables (Formspree endpoint, analytics, etc.)
5. Attach custom domain `sarowaralam.dev` and enable automatic deployments

### Post-Launch Checklist
- ✅ PWA manifest + icons + service worker (installable)
- ✅ Robots.txt and Open Graph assets
- ✅ Case-study rich `/projects` page with filters + search
- ✅ Error boundary + custom 404
- 🔲 Replace sample project images (`public/images/projects/*.jpg`) with real optimized screenshots
- 🔲 Run Lighthouse (Performance / Accessibility / Best Practices / SEO ≥ 90) and capture screenshot for docs
- 🔲 Update `public/resume.pdf` with the final CV export

### Notes
- All homepage/site copy is driven from `lib/data.ts`.
- Tailwind utility classes follow mobile-first spacing + dark-mode variants.
- Contact form includes optimistic UX, validation, rate limiting, and integrates with Formspree once the endpoint is supplied.
