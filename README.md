# MovieFinder 🎬

A production-ready Movie Discovery App built with Next.js (App Router), TypeScript, Tailwind CSS, and the TMDB API.

## Features

- **Browse Movies** — Explore popular movies in a responsive grid (2/3/4 columns for mobile/tablet/desktop)
- **Search** — Real-time search with 500ms debounce to minimize API calls
- **Movie Details** — Dedicated detail pages with poster, overview, rating, genres, runtime, and release date
- **Favorites** — Add/remove favorites with localStorage persistence across sessions
- **Pagination** — Manual Previous/Next pagination showing exactly 12 movies per page
- **State Handling** — Loading, error, and empty states for every data-fetching scenario
- **Accessible** — ARIA labels, keyboard navigation, focus styles, and reduced-motion support
- **Responsive** — Mobile-first design with clean dark aesthetic

## Tech Stack

| Technology | Usage |
|---|---|
| Next.js 16 (App Router) | Framework & routing |
| TypeScript | Type safety throughout |
| Tailwind CSS | Styling & responsive design |
| TMDB API | Movie data source |
| localStorage | Favorites persistence |

## Environment Setup

1. Get a free TMDB API key at https://www.themoviedb.org/settings/api

2. Create a `.env.local` file in the project root:

```bash
NEXT_PUBLIC_TMDB_API_KEY=your_actual_api_key_here
```

> **Never** commit your `.env.local` file. It is already in `.gitignore`.

## Local Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/movie-finder-vanshika.git
cd movie-finder-vanshika

# Install dependencies
npm install

# Set up environment variables
cp .env.local.example .env.local
# Edit .env.local and add your TMDB API key

# Start development server
npm run dev
```

Open http://localhost:3000 in your browser.

## Build

```bash
# Create production build
npm run build

# Start production server locally
npm start

# Run linter
npm run lint
```

## Project Structure

```
movie-finder-vanshika/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   ├── not-found.tsx
│   ├── page.tsx
│   ├── favorites/
│   │   └── page.tsx
│   └── movie/
│       └── [id]/
│           └── page.tsx
├── components/
│   ├── FavoritesProvider.tsx
│   ├── Footer.tsx
│   ├── Loading.tsx
│   ├── MovieCard.tsx
│   ├── Navbar.tsx
│   ├── Pagination.tsx
│   └── SearchBar.tsx
├── hooks/
│   ├── useDebounce.ts
│   └── useFavorites.ts
├── lib/
│   └── tmdb.ts
├── .env.local.example
├── AI_LOG.md
└── README.md
```

## Deployment on Vercel

### Method 1 — Vercel CLI

```bash
npm install -g vercel
vercel login
vercel
```

### Method 2 — GitHub Integration

1. Push to GitHub (repo: `movie-finder-vanshika`)
2. Go to https://vercel.com/new
3. Import your repository
4. Add env var: `NEXT_PUBLIC_TMDB_API_KEY` = your key
5. Click **Deploy**

## Key Design Decisions

- **12 movies per page** — Enforced via `results.slice(0, 12)` after every TMDB fetch
- **Favorites via Context** — A single `FavoritesProvider` wraps the app for global state without prop drilling
- **500ms debounce** — Prevents excessive API calls while the user types
- **TMDB page cap** — Capped at 500 (TMDB's hard limit) to prevent API errors
- **Dark theme** — zinc-950 background with amber-400 accent for a cinematic feel

## Attribution

This product uses the TMDB API but is not endorsed or certified by TMDB.

---

Built for Jeevan — Vanshika Saxena
