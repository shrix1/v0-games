import Image from "next/image"
import { Play } from "lucide-react"
import type { FeaturedGame } from "@/lib/featured-games"

const BIG = "col-span-2 h-56 md:row-span-2 md:h-auto"
const SMALL = "h-44"
const WIDE = "col-span-2 h-44"
const TILES = [BIG, SMALL, SMALL, WIDE]

function FeaturedTile({ game, tile }: { game: FeaturedGame; tile: string }) {
  const badge = game.url ? game.isNew && "NEW" : "COMING SOON"

  const content = (
    <>
      <Image
        src={game.cover}
        alt=""
        fill
        loading="eager"
        className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
      />
      <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-black/90 via-black/60 to-transparent" />
      {badge && (
        <div
          className={`absolute top-3 left-3 text-xs font-medium px-2 py-1 rounded-full ${game.url ? "bg-white text-black" : "bg-black/70 text-white"}`}
        >
          {badge}
        </div>
      )}
      {game.url && (
        <div className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-white text-black shadow-md transition-transform duration-200 group-hover:scale-110">
          <Play className="w-3.5 h-3.5 fill-current" />
        </div>
      )}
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
    </>
  )

  const className = `relative block overflow-hidden rounded-xl bg-black ${tile}`
  return game.url ? (
    <a
      href={game.url}
      className={`group outline-none focus-visible:ring-4 focus-visible:ring-black focus-visible:ring-offset-2 ${className}`}
    >
      {content}
    </a>
  ) : (
    <div className={className}>{content}</div>
  )
}

export default function FeaturedGames({ games }: { games: FeaturedGame[] }) {
  return (
    <section className="mb-16">
      <h2 className="text-xl font-bold text-black mb-4">New & featured</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {games.map((game, i) => (
          <FeaturedTile key={game.title} game={game} tile={TILES[i]} />
        ))}
      </div>
    </section>
  )
}
