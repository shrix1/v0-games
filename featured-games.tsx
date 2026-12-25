import Image from "next/image"
import { Play } from "lucide-react"
import { FEATURED_GAMES, type FeaturedGame } from "@/lib/featured-games"

const BIG = "col-span-2 h-56 md:row-span-2 md:h-auto"
const SMALL = "h-44"
const WIDE = "col-span-2 h-44"
const TILES = [BIG, SMALL, SMALL, WIDE]

function FeaturedTile({ game, tile }: { game: FeaturedGame; tile: string }) {
  return (
    <a
      href={game.url}
      className={`group relative block overflow-hidden rounded-xl bg-black outline-none focus-visible:ring-4 focus-visible:ring-black focus-visible:ring-offset-2 ${tile}`}
    >
      <Image
        src={game.cover}
        alt=""
        fill
        loading="eager"
        className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
      />
      <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-black/90 via-black/60 to-transparent" />
      {game.isNew && (
        <div className="absolute top-3 left-3 bg-white text-black text-xs font-medium px-2 py-1 rounded-full">NEW</div>
      )}
      <div className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-white text-black shadow-md transition-transform duration-200 group-hover:scale-110">
        <Play className="w-3.5 h-3.5 fill-current" />
      </div>
      <div className="absolute inset-x-0 bottom-0 p-4">
        <h3 className={`font-bold text-white ${tile === BIG ? "text-2xl md:text-3xl" : "text-lg leading-tight"}`}>
          {game.title}
        </h3>
        <p
          className={`mt-1 text-white/90 ${tile === BIG ? "text-sm" : "text-xs"} ${tile === SMALL ? "hidden sm:block" : ""}`}
        >
          {game.description}
        </p>
      </div>
    </a>
  )
}

export default function FeaturedGames() {
  return (
    <section className="mb-16">
      <h2 className="text-xl font-bold text-black mb-4">New & featured</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {FEATURED_GAMES.map((game, i) => (
          <FeaturedTile key={game.title} game={game} tile={TILES[i]} />
        ))}
      </div>
    </section>
  )
}
