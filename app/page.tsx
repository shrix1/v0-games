import FeaturedGames from "../featured-games"
import GameDashboard from "../game-dashboard"
import { getFeaturedGames } from "@/lib/featured-games"

export default async function Home() {
  return <GameDashboard featured={<FeaturedGames games={await getFeaturedGames()} />} />
}
