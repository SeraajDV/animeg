import { useEffect } from "react";
import { useSelector } from "react-redux";
import "./Main.css";
import Anime from "./Anime/Anime";
export default function Main() {
  const anime = useSelector((state) => state.anime.animeList);

  useEffect(() => {
    localStorage.setItem("anime", JSON.stringify(anime));
  }, [anime]);


  return (
    <div className="Main">
      {anime.map((animeItem, i) => (
        <Anime
          key={i}
          title={animeItem.title}
          season={animeItem.season}
          episode={animeItem.episode}
        />
      ))}
    </div>
  );
}
