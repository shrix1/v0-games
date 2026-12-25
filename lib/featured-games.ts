/** Our bigger games, which live on their own site. The menu shows them above the mini games. */
export interface FeaturedGame {
  title: string
  description: string
  /** Picture taken in the game, in public/covers/ */
  cover: string
  /** Leave it out while the game has no address: the card says "COMING SOON" */
  url?: string
  /** The address is settled but nothing is deployed there yet: "COMING SOON" until it answers */
  awaitingLaunch?: boolean
  isNew?: boolean
}

/** In tile order: one big, two small, one wide */
const FEATURED_GAMES: FeaturedGame[] = [
  {
    title: "Gravity Feud",
    description: "Downhill bike racing with fists. Split screen, online rooms, gamepads.",
    cover: "/covers/gravity-feud.webp",
    url: "https://downhill.shrix1.com",
    awaitingLaunch: true,
    isNew: true,
  },
  {
    title: "Bend or Break",
    description: "Two players, one webcam. Bend or lose.",
    cover: "/covers/bend-or-break.webp",
    isNew: true,
  },
  {
    title: "Shri Sports",
    description: "Six sports, played with your webcam.",
    cover: "/covers/shri-sports.webp",
    url: "https://fun.shrix1.com",
    isNew: true,
  },
  {
    title: "TFL Games",
    description: "Snake & Ladder, XOX and Chaos Board with your friends.",
    cover: "/covers/tfl-games.webp",
    url: "https://tflgames.shrix1.com",
  },
]

async function answers(url: string): Promise<boolean> {
  try {
    const res = await fetch(url, {
      method: "HEAD",
      signal: AbortSignal.timeout(3000),
      next: { revalidate: 300 },
    })
    return res.ok
  } catch {
    return false
  }
}

/** The featured games, without the address of those that can't be played yet */
export function getFeaturedGames(): Promise<FeaturedGame[]> {
  return Promise.all(
    FEATURED_GAMES.map(async (game) =>
      game.url && game.awaitingLaunch && !(await answers(game.url)) ? { ...game, url: undefined } : game,
    ),
  )
}
