import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { deleteAnime } from "../../features/anime/animeSlice";
import SwipeToDelete from 'react-swipe-to-delete-component';
import "./Main.css";
import 'react-swipe-to-delete-component/dist/swipe-to-delete.css';
import Anime from "./Anime/Anime";
export default function Main() {
  const anime = useSelector((state) => state.anime.animeList);
  const dispatch = useDispatch();

  useEffect(() => {
    localStorage.setItem("anime", JSON.stringify(anime));
  }, [anime]);

  const list = anime.map((item, i) => (
    <SwipeToDelete key={i} onDelete={() =>dispatch(deleteAnime(item.title))}>
      <Anime
          className="list-group-item"
          key={i}
          title={item.title}
          season={item.season}
          episode={item.episode}
        />
    </SwipeToDelete>
  ));

  return (
    <div className="Main list-group">
      {list}
    </div>
  );
}
