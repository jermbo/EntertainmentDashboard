# Entertainment Dashboard Design

## Overview

A retro-cyberpunk entertainment media dashboard for tracking and browsing personal collections of movies, games, books, and music. Built with [Astro](https://astro.build) using content collections and markdown-based data storage.

**Inspiration:** [Pixel Palace](./inspiration/pixel-palace.png) — a neon-styled, grid-based entertainment interface with dark theme and pixel art aesthetic.

## Visual Design

### Aesthetic
- **Theme:** Dark retro cyberpunk with neon accents
- **Primary Colors:** Deep purple/black background with magenta/pink and cyan neon highlights
- **Typography:** Pixel/monospace fonts for headings, maintaining retro feel
- **Layout:** Grid-based arrangement of media covers/cards with borders and glow effects

### Core Pages

#### Home Page
- Horizontal scrollable sections for each category (Movies, Games, Books, Music)
- Each section displays a grid of media covers/artwork
- Category headers with navigation links to dedicated pages
- Maintains full Pixel Palace aesthetic

#### Category Pages
- Dedicated page per category with category-specific functionality
- Full grid display of all items in that category
- Filtering and sorting capabilities
- **Games page:** Console/platform filter (due to physical vs digital tracking)
- Details view/modal on card click

## Content Structure

Content is stored as markdown files in category folders with enriched metadata pulled from external APIs during intake.

### Movies
**Metadata Fields:**
- `title` (string) — Movie title
- `year` (number) — Release year
- `rating` (number) — User rating/score
- `poster` (string) — URL/path to poster artwork
- `watched` (boolean) — Viewing status
- `genre` (array) — Genre tags

**Storage:** `src/content/movies/`

### Games
**Metadata Fields:**
- `title` (string) — Game title
- `console` (string) — Platform/console (Nintendo Switch, PS5, PC, etc.)
- `physical` (boolean) — Physical copy (true) vs digital (false)
- `rating` (number) — User rating/score
- `cover` (string) — URL/path to game cover artwork
- `completed` (boolean) — Completion status

**Storage:** `src/content/games/`

### Books
**Metadata Fields:**
- `title` (string) — Book title
- `author` (string) — Author name(s)
- `year` (number) — Publication year
- `rating` (number) — User rating/score
- `cover` (string) — URL/path to book cover artwork
- `read` (boolean) — Reading status

**Storage:** `src/content/books/`

### Music
**Metadata Fields:**
- `artist` (string) — Artist/band name
- `album` (string) — Album title
- `year` (number) — Release year
- `rating` (number) — User rating/score
- `cover` (string) — URL/path to album artwork

**Storage:** `src/content/music/`

## Intake System

### Admin Page
A dedicated admin interface accessible within the dashboard for adding new media to collections.

**Workflow:**
1. User accesses admin page and selects category (movie, game, book, music)
2. User enters minimal information (title, platform for games, etc.)
3. Form queries external API to fetch enriched data:
   - **Movies:** TMDB (The Movie Database)
   - **Games:** IGDB (Internet Game Database)
   - **Books:** Google Books API or similar
   - **Music:** Spotify API or similar
4. Form displays auto-populated results (artwork, details, metadata)
5. User confirms/edits and submits
6. System generates/updates markdown file in appropriate category folder
7. Site rebuilds to reflect new content

### Data Enrichment
- API lookups provide canonical artwork and metadata
- Reduces manual data entry during intake
- Local storage as markdown ensures source of truth remains in repo
- Astro collections handle markdown parsing and type safety

## Key Features

- **Easy intake:** Minimal form with API enrichment to reduce friction
- **Physical vs Digital tracking:** Games page supports filtering by ownership type
- **Category-specific views:** Each media type has tailored presentation and filtering
- **Retro aesthetic:** Consistent neon cyberpunk design across all pages
- **Markdown-based:** Simple, version-controllable content storage

## Related Documents
- [Architecture](./architecture.md) — Technical implementation details and API integration
- [Inspiration Reference](./inspiration/pixel-palace.png) — Design reference image
