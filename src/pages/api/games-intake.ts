import type { APIRoute } from 'astro';
import fs from 'fs';
import path from 'path';

interface GameData {
  title: string;
  console: string;
  physical: boolean;
  rating?: number;
  cover?: string;
  completed?: boolean;
}

// Generate slug from title
function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 200);
}

// Create markdown file for game
function createGameMarkdown(game: GameData): string {
  const frontmatter = {
    title: game.title,
    console: game.console,
    physical: game.physical,
    rating: game.rating,
    cover: game.cover,
    completed: game.completed || false,
  };

  // Filter out undefined values
  Object.keys(frontmatter).forEach(key =>
    frontmatter[key as keyof typeof frontmatter] === undefined && delete frontmatter[key as keyof typeof frontmatter]
  );

  const yaml = Object.entries(frontmatter)
    .map(([key, value]) => {
      if (typeof value === 'string') {
        return `${key}: "${value}"`;
      }
      return `${key}: ${value}`;
    })
    .join('\n');

  return `---\n${yaml}\n---\n\n${game.title}\n`;
}

// Save game to markdown file
function saveGame(game: GameData): boolean {
  try {
    const gamesDir = path.join(process.cwd(), 'src', 'content', 'games');

    // Ensure directory exists
    if (!fs.existsSync(gamesDir)) {
      fs.mkdirSync(gamesDir, { recursive: true });
    }

    const slug = generateSlug(game.title);
    const filePath = path.join(gamesDir, `${slug}.md`);

    // Check if file already exists
    if (fs.existsSync(filePath)) {
      throw new Error('Game already exists in collection');
    }

    const markdown = createGameMarkdown(game);
    fs.writeFileSync(filePath, markdown, 'utf-8');
    return true;
  } catch (error) {
    console.error('Error saving game:', error);
    return false;
  }
}

// Mock IGDB search for now (returns empty results)
// In production, you would implement actual IGDB API integration
async function searchIGDB(query: string): Promise<any[]> {
  // TODO: Implement IGDB API integration
  // For now, return empty results to show the flow works
  // You'll need to:
  // 1. Get Twitch OAuth credentials
  // 2. Exchange for IGDB API credentials
  // 3. Query IGDB with the game title

  // Mock result for demonstration
  if (query.toLowerCase().includes('zelda')) {
    return [
      {
        id: 7346,
        name: 'The Legend of Zelda: Tears of the Kingdom',
        first_release_date: 1684108800,
        cover: {
          url: 'https://images.igdb.com/igdb/image/upload/t_cover_big/co2p8p.jpg',
        },
      },
    ];
  }

  return [];
}

export const POST: APIRoute = async ({ request }) => {
  try {
    if (request.method !== 'POST') {
      return new Response(
        JSON.stringify({ error: 'Method not allowed' }),
        { status: 405, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const body = await request.json();
    const { action, title, console: gameConsole, physical, rating, cover } = body;

    if (!action) {
      return new Response(
        JSON.stringify({ error: 'Action required' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    if (action === 'lookup') {
      if (!title) {
        return new Response(
          JSON.stringify({ error: 'Title required for lookup' }),
          { status: 400, headers: { 'Content-Type': 'application/json' } }
        );
      }

      // Search IGDB for the game
      const results = await searchIGDB(title);

      return new Response(JSON.stringify({ results }), {
        headers: { 'Content-Type': 'application/json' },
      });
    }

    if (action === 'add') {
      if (!title || !gameConsole) {
        return new Response(
          JSON.stringify({ error: 'Title and console are required' }),
          { status: 400, headers: { 'Content-Type': 'application/json' } }
        );
      }

      const gameData: GameData = {
        title,
        console: gameConsole,
        physical: physical || false,
        rating: rating || undefined,
        cover: cover || undefined,
        completed: false,
      };

      const saved = saveGame(gameData);

      if (saved) {
        return new Response(
          JSON.stringify({ success: true, message: 'Game added successfully' }),
          { status: 200, headers: { 'Content-Type': 'application/json' } }
        );
      } else {
        return new Response(
          JSON.stringify({ error: 'Failed to save game' }),
          { status: 500, headers: { 'Content-Type': 'application/json' } }
        );
      }
    }

    return new Response(
      JSON.stringify({ error: 'Invalid action' }),
      { status: 400, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error('API Error:', error);
    return new Response(
      JSON.stringify({
        error: error instanceof Error ? error.message : 'Internal server error',
      }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
};
