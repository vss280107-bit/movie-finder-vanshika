# AI_LOG.md

## Tools Used

- **Claude (Anthropic)** — Used to scaffold the entire Next.js project structure, generate TypeScript types, write TMDB API integration, build React components (MovieCard, SearchBar, Pagination, Navbar, Footer, Loading), implement the custom `useDebounce` and `useFavorites` hooks, wire up the FavoritesProvider context, and author README.md.

---

## Best Prompts

### Prompt 1
> "Build a `useFavorites` hook that stores movies in localStorage, handles SSR hydration safely, and exposes `toggleFavorite`, `isFavorite`, `addFavorite`, and `removeFavorite`. It must not throw on the server side."

**Why it worked:** Being explicit about the SSR hydration constraint prevented the common bug of calling `localStorage` during server render, which causes a `ReferenceError`. Naming the exact API surface (the four functions) meant the output was drop-in ready without refactoring.

### Prompt 2
> "Create a `Pagination` component in React/TypeScript that shows Previous and Next buttons, ellipsis for large page counts, and highlights the current page with an amber accent. Buttons must have proper `aria-label` and `aria-current` attributes."

**Why it worked:** Including the accessibility requirements (`aria-label`, `aria-current`) in the same prompt as the visual requirements produced an accessible component in one pass, rather than needing a follow-up accessibility audit. Specifying the amber accent tied it directly to the design system.

### Prompt 3
> "Write a TMDB API module in TypeScript that: exports typed interfaces for Movie, MovieDetails, Genre, and MoviesResponse; wraps fetch with a reusable `fetchTMDB` function; reads the API key from `process.env.NEXT_PUBLIC_TMDB_API_KEY`; and throws a descriptive error when the key is missing rather than making a broken request."

**Why it worked:** Separating the API layer into a dedicated `lib/tmdb.ts` module with typed interfaces made it easy to import exact types across the whole app. Explicitly asking for a missing-key guard prevented a class of silent failures where the app would make unauthenticated requests and return confusing 401 errors.

---

## What I Fixed Manually

**Issue: TMDB returns up to 20 results per page, but the requirement is exactly 12.**

The initial AI-generated home page passed the TMDB page number directly and displayed all results returned by the API (up to 20). The requirement specifies exactly 12 movies per page. I manually added `data.results.slice(0, MOVIES_PER_PAGE)` (where `MOVIES_PER_PAGE = 12`) after the API call in `app/page.tsx` to enforce the hard limit. The TMDB page boundaries are still used for the Previous/Next buttons, ensuring pagination works correctly while the visual grid always shows exactly 12 cards.
