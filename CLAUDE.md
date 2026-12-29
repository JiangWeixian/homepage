# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

- `pnpm dev` - Start development server
- `pnpm build` - Build production application
- `pnpm start` - Start production server
- `pnpm test` - Run tests with Vitest
- `pnpm lint` - Run ESLint with flat config (`eslint.config.mjs`)
- `pnpm lint:fix` - Run ESLint with auto-fix

## Project Architecture

This is a Next.js 16 homepage/blog (Pages Router) built with:

- **Framework**: Next.js 16.5.3 with React 19 and Turbopack
- **Language**: TypeScript 6
- **Styling**: Tailwind CSS 4 + shadcn/ui components (Radix UI primitives)
- **Content**: GitHub Issues as blog posts (fetched via GraphQL API), statically generated with `getStaticProps` / `getStaticPaths` and refreshed on demand with `res.revalidate()`
- **Package Manager**: pnpm
- **Testing**: Vitest 5
- **Linting**: ESLint 10 with @aiou/eslint-config

### Key Components

- **UI Components**: Uses shadcn/ui components for consistent design system
  - `components/ui/typography.tsx` - Text and heading components
  - `components/ui/link.tsx` - Link component with animation support
  - `components/ui/card.tsx` - Card component for layouts
  - `components/ui/separator.tsx` - Visual separators
  - `components/ui/toc.tsx` - Table of contents component
- **GitHub Integration**: `lib/github.ts` provides GraphQL client for fetching issues as blog content
- **3D Effects**: Atropos library for 3D card/banner effects on homepage
- **Path Aliases**: `~/` maps to project root (configured in tsconfig.json)

### Content Strategy

The site uses GitHub Issues as a CMS:
- Issues with `issues` label are published blog posts
- Issues with `issues-dev` label are development content
- Content is fetched server-side via GitHub GraphQL API
- Requires `GITHUB_TOKEN` environment variable

### Build Configuration

- **SVG Handling**: SVGs are processed via `@svgr/webpack` configured as a Turbopack rule
- **Image Optimization**: Configured for specific remote patterns including GitHub
- **Environment Variables**: Runtime environment detection for Vercel deployment
- **MDX**: Compiled with `next-mdx-remote` and highlighted with `@shikijs/rehype`

### Page Structure

- `/` - Homepage with 3D banner and introduction
- `/issues` - Blog listing page
- `/issues/id/[id]` - Individual blog post pages
- `/projects` - Projects showcase
- `/readlist` - Reading list

### Styling Architecture

- **shadcn/ui**: Component library built on Radix UI + Tailwind CSS
- **CSS Variables**: Dark/light theme support via CSS custom properties
- **Tailwind CSS 4**: Configured via `@import "tailwindcss"` and `@config` in `styles/globals.css`, with PostCSS plugin `@tailwindcss/postcss`
- **Global Styles**: Located in `styles/` directory
- **Component System**: 
  - `lib/utils.ts` - Contains `cn()` utility for conditional classes
  - `components.json` - shadcn/ui configuration
  - Custom CSS for specific components (Atropos, NProgress, prose)

### API Routes

- `/api/readlist` - On-demand revalidation endpoint for `/readlist`
- `/api/revalidate` - On-demand ISR revalidation endpoint for `/issues` and `/issues/id/[id]`