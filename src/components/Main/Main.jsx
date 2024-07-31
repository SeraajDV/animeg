import { useEffect } from "react";
import { useSelector } from "react-redux";
import "./Main.css";
import Anime from "./Anime/Anime";
import SwipeToDelete from 'react-swipe-to-delete-component';
import 'react-swipe-to-delete-component/dist/swipe-to-delete.css';

export default function Main() {
  const anime = useSelector((state) => state.anime.animeList);

  useEffect(() => {
    localStorage.setItem("anime", JSON.stringify(anime));
  }, [anime]);

  const list = anime.map((animeItem, i) => (
    <SwipeToDelete key={i}>
      <Anime
        key={i}
        title={animeItem.title}
        season={animeItem.season}
        episode={animeItem.episode}
      />
    </SwipeToDelete>
  ));

  return <div className="Main list-group">{list}</div>;
}
