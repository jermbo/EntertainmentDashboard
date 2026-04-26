# Product Requirements Document — Entertainment Dashboard

## Vision
A personal entertainment media collection dashboard with a retro-cyberpunk aesthetic, enabling users to organize and browse their movies, games, books, and music collections.

## MVP Scope

### Phase 1: Movies + Games Intake (v1.0)

**Movies**
- Display all movies from existing JSON data as markdown files
- Home page with scrollable movies grid
- Dedicated movies category page with full grid display
- Movie metadata: title, year, rating, poster, watched status, genre

**Games Intake Form**
- Admin page accessible from dashboard
- Intake form to add new games to collection
- Minimal form fields: title, console/platform, physical/digital checkbox
- IGDB API integration to auto-populate: cover artwork, metadata
- Generated markdown files stored in `src/content/games/`
- Game metadata: title, console, physical flag, rating, cover, completed status

**UI & Branding**
- Pixel Palace retro-cyberpunk aesthetic across all pages
- Dark theme with neon magenta/pink and cyan accents
- Pixel/monospace typography
- Grid-based layout with bordered cards and glow effects

### Phase 1 Deliverables
- [ ] Movies collection converted from JSON to markdown
- [ ] Home page with scrollable movies section
- [ ] Movies category page with filtering/sorting
- [ ] Games admin page with intake form
- [ ] IGDB API integration for game enrichment
- [ ] Games category page with console filtering
- [ ] Pixel Palace design implemented across pages

---

## Future Phases

### Phase 2: Books & Music (v1.1)
- Books intake form with Google Books API integration
- Music intake form with Spotify API integration
- Dedicated category pages for books and music

### Phase 2 Deliverables
- [ ] Books and music sections on home page
- [ ] Intake forms for books and music
- [ ] Category pages with search/filter
- [ ] Expand metadata tracking as needed

### Phase 3: Enhanced Features (v1.2+)
- Search across all collections
- Advanced filtering and sorting
- User ratings/reviews interface
- Collection statistics/dashboard
- Export/backup functionality
- Personalized recommendations

---

## Success Criteria

**v1.0 is successful when:**
- Movies grid displays on home and category pages without errors
- Games intake form successfully creates markdown files
- IGDB API lookups return accurate data and artwork
- Pixel Palace aesthetic is consistent and recognizable
- Intake workflow is intuitive and requires minimal manual data entry

---

## Timeline
- **MVP Target:** Completed when home page with movies and games intake form are functional

---

## Related Documents
- [Design](./design.md) — Visual design and aesthetic goals
- [Architecture](./architecture.md) — Technical implementation details
