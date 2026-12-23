import "./rotation.css";
import { ArrowUpRight, Shuffle } from "lucide-react";
import { Link } from "react-router-dom";
import { usePlayerStore, type Song } from "@/store/playerStore";

interface HomeFeatureProps {
  songs: Song[];
  username?: string;
}

export function HomeFeature({ songs, username }: HomeFeatureProps) {
  const playing = usePlayerStore((state) => state.isPlaying);
  const surprise = () => {
    if (!songs.length) return;
    const index = Math.floor(Math.random() * songs.length);
    usePlayerStore.getState().playSong(songs[index], songs);
  };

  return (
    <section className="rotation" aria-label="Your rotation">
      <div className="rotation-copy">
        <p className="truncate text-xs uppercase font-bold tracking-[.14em]">
          {username ? "Hey, " + username : "MuzixHub"}
        </p>
        <h1>Your rotation.</h1>
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          {songs.length > 0 && (
            <button onClick={surprise} className="inline-flex min-h-11 items-center gap-2 bg-black text-white rounded-full px-5 font-bold text-sm transition-transform hover:-translate-y-0.5 active:scale-95">
              <Shuffle className="size-4" /> Surprise me
            </button>
          )}
          <Link to="/explore" className="inline-flex min-h-11 items-center gap-1 px-3 rounded-full text-sm font-bold hover:bg-black/10 transition-colors">
            Explore <ArrowUpRight className="size-4" />
          </Link>
        </div>
      </div>
      <div className="sleeve-stack" aria-hidden="true">
        <div className="record" data-playing={playing} />
        <img src="/afterhours.jpg" alt="" />
      </div>
    </section>
  );
}
