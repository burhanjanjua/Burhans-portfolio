# Burhan Janjua Portfolio

A single-page portfolio built with Next.js, React, TypeScript, Tailwind CSS, Framer Motion, and Three.js. The app includes a hero, bento-style about section, skills, professional experience, projects, credentials, process cards, and contact footer.

## Getting Started

Install dependencies:

```bash
npm install
```

Run the local development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```bash
app/              App Router pages, layout, global styles, and providers
components/       Portfolio sections and reusable UI components
data/             Static portfolio content
lib/              Shared utilities
public/           Static images and SVG assets
```

## Content

Most visible portfolio content lives in [data/index.ts](/Users/burhanjanjua/dev/burhan-portfolio/data/index.ts). Update that file for profile details, nav items, skills, projects, experience, education, certifications, achievements, and social icons.

SEO metadata is in [app/layout.tsx](/Users/burhanjanjua/dev/burhan-portfolio/app/layout.tsx). Set `NEXT_PUBLIC_SITE_URL` when deploying so canonical and Open Graph URLs point at the production domain.

## Scripts

```bash
npm run dev      # Start the development server
npm run build    # Create a production build
npm run start    # Run the production server
npm run lint     # Run linting
npm run deploy   # Deploy to Vercel
```

## Environment

The app can run without environment variables. Optional deployment metadata:

```env
NEXT_PUBLIC_SITE_URL=https://your-domain.example
```

## License

MIT License. See [LICENSE](/Users/burhanjanjua/dev/burhan-portfolio/LICENSE).
