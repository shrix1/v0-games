/** Our bigger games, which live on their own site. The menu shows them above the mini games. */
export interface FeaturedGame {
  title: string
  description: string
  /** Picture taken in the game, in public/covers/ */
  cover: string
  url: string
  isNew?: boolean
}

/** In tile order: one big, two small, one wide */
export const FEATURED_GAMES: FeaturedGame[] = [
  {
    title: "Gravity Feud",
    description: "Downhill bike racing with fists. Split screen, online rooms, gamepads.",
    cover: "/covers/gravity-feud.webp",
    url: "https://downhill.shrix1.com",
    isNew: true,
  },
  {
    title: "Bend or Break",
    description: "Two players, one webcam. Bend or lose.",
    cover: "/covers/bend-or-break.webp",
    url: "https://bend.shrix1.com",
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
