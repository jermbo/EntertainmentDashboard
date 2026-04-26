# Architecture — Entertainment Dashboard

## Tech Stack

- **Framework:** Astro (static site generator with partial islands for interactivity)
- **JavaScript:** Vanilla JS (no frameworks, minimal dependencies)
- **Styling:** Modern CSS (CSS Grid, CSS Custom Properties, CSS Modules or scoped styles)
- **HTML:** Semantic HTML5
- **Content:** Astro Content Collections (markdown with YAML frontmatter)
- **APIs:** IGDB (games), TMDB (movies, future), Google Books (books, future), Spotify (music, future)

## Project Structure

```
src/
├── components/
│   ├── Navigation.astro
│   ├── MediaGrid.astro          # Reusable grid component
│   ├── MediaCard.astro          # Individual media card
│   └── admin/
│       └── GameIntakeForm.astro # Games admin form (Astro island)
├── content/
│   ├── config.ts                # Content collections schema
│   ├── movies/                  # Movie markdown files
│   │   ├── movie1.md
│   │   └── movie2.md
│   └── games/                   # Game markdown files
│       ├── game1.md
│       └── game2.md
├── pages/
│   ├── index.astro              # Home page
│   ├── movies/
│   │   └── index.astro          # Movies category page
│   ├── games/
│   │   └── index.astro          # Games category page
│   ├── admin/
│   │   └── games.astro          # Games intake admin page
│   └── api/
│       └── games-intake.ts      # Server endpoint for form submission
├── styles/
│   ├── global.css               # Global styles, variables, theme
│   ├── components.css           # Component-specific styles
│   └── pixel-palette.css        # Pixel Palace aesthetic variables
└── lib/
    ├── api-clients.ts           # API integration helpers (IGDB, etc)
    └── markdown-generator.ts    # Markdown file generation utilities
```

## Content Collections

### Schema Definition (`src/content/config.ts`)

```typescript
import { defineCollection, z } from 'astro:content';

const moviesCollection = defineCollection({
  schema: z.object({
    title: z.string(),
    year: z.number(),
    rating: z.number().min(0).max(10),
    poster: z.string(),
    watched: z.boolean(),
    genre: z.array(z.string()),
  }),
});

const gamesCollection = defineCollection({
  schema: z.object({
    title: z.string(),
    console: z.string(),
    physical: z.boolean(),
    rating: z.number().min(0).max(10),
    cover: z.string(),
    completed: z.boolean(),
  }),
});

export const collections = {
  movies: moviesCollection,
  games: gamesCollection,
};
```

### Markdown File Format

**Example:** `src/content/movies/inception.md`
```markdown
---
title: "Inception"
year: 2010
rating: 9
poster: "https://image.tmdb.org/t/p/w500/..."
watched: true
genre: ["sci-fi", "thriller", "action"]
---
```

**Example:** `src/content/games/zelda-tears-of-kingdom.md`
```markdown
---
title: "The Legend of Zelda: Tears of the Kingdom"
console: "Nintendo Switch"
physical: true
rating: 10
cover: "https://images.igdb.com/..."
completed: true
---
```

## Admin Page & Intake Form

### Games Intake Admin Page (`src/pages/admin/games.astro`)

Server-rendered Astro page with a client-side island for the intake form.

```astro
---
// Server-side: validate admin access, fetch existing games
import GameIntakeForm from '../../components/admin/GameIntakeForm.astro';
const games = await getCollection('games');
---

<Layout title="Admin - Games Intake">
  <GameIntakeForm client:load games={games} />
</Layout>
```

### Vanilla JS Form Component (`src/components/admin/GameIntakeForm.astro`)

Astro island with vanilla JS for form interactivity:
- Text input for game title
- Dropdown for console/platform
- Checkbox for physical vs digital
- Submit triggers API call to `POST /api/games-intake`
- Displays API results (cover, metadata) for confirmation
- Form validation using HTML5 and custom JS validation
- Loading states during API lookup
- Confirmation flow before file creation

**Implementation approach:**
- Use `<form>` with semantic HTML
- Vanilla JS event listeners for form interactions
- `fetch()` API for server communication
- Modern CSS for responsive form layout and loading states

### Server Endpoint (`src/pages/api/games-intake.ts`)

Astro server endpoint handling:
1. Receives form submission (title, console, physical flag)
2. Calls IGDB API to lookup game data
3. Extracts relevant metadata (cover URL, etc)
4. Returns enriched data to client for confirmation
5. On final confirmation, generates markdown file
6. Returns success/error response

**Note:** File generation strategy—evaluate whether files are generated at build-time or stored in versioned directory structure that Astro can detect.

## Styling Strategy

### Global Theme (`src/styles/pixel-palette.css`)

CSS Custom Properties for Pixel Palace aesthetic:
```css
:root {
  /* Neon Palette */
  --color-bg-dark: #0a0a0a;
  --color-bg-darker: #050505;
  --color-neon-magenta: #ff006e;
  --color-neon-pink: #ff1493;
  --color-neon-cyan: #00d4ff;
  --color-neon-purple: #b000ff;
  
  /* Typography */
  --font-pixel: 'Press Start 2P', monospace;
  --font-mono: 'JetBrains Mono', monospace;
  
  /* Spacing & Layout */
  --gap-sm: 0.5rem;
  --gap-md: 1rem;
  --gap-lg: 2rem;
}
```

### Component Styling

Use **CSS Grid** for layouts:
- Home page: Flex container with scrollable sections
- Grid for media cards: `display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr))`
- Individual cards: Bordered with neon outline, glow on hover

Use **CSS Modules** or **scoped styles** for component-level styling to avoid global conflicts.

Use **modern CSS techniques:**
- `grid` and `flex` for layouts
- `gap` property for spacing
- CSS variables for theming
- `@supports` queries for browser feature detection
- `:has()` selector for state management where applicable

## API Integration

### IGDB API Client (`src/lib/api-clients.ts`)

Wrapper for IGDB API calls:
```typescript
async function lookupGame(title: string, platform?: string) {
  // Query IGDB API
  // Return: title, cover URL, release date, genres, platforms
  // Error handling for failed lookups
}
```

**Considerations:**
- IGDB requires Twitch OAuth for authentication
- Rate limiting and caching strategy
- Error handling for network/API failures
- Fallback behavior if API is unavailable

### Future API Clients
- TMDB for movies
- Google Books API for books
- Spotify API for music

## Data Flow

### Adding a New Game (MVP Flow)

```
User → Admin Form
  ↓
User enters: title, console, physical (Y/N)
  ↓
Form submits via fetch() to /api/games-intake
  ↓
Server queries IGDB API
  ↓
Server returns enriched data (cover, metadata)
  ↓
Form displays results for user confirmation
  ↓
User confirms or edits
  ↓
Server generates markdown file: src/content/games/{slug}.md
  ↓
Astro detects new file on next build
  ↓
Games category page updates automatically
```

## Build & Deployment

- **Static Generation:** Astro generates static HTML for all pages at build time
- **Content Detection:** Astro Content Collections auto-detect new markdown files
- **Build Trigger:** After intake form creates markdown files, rebuild needed to reflect changes
  - Could integrate with file watchers in dev
  - For production, consider CI/CD integration or webhook triggers

## Related Documents
- [Design](./design.md) — Visual design specifications
- [PRD](./prd.md) — Feature requirements and roadmap
