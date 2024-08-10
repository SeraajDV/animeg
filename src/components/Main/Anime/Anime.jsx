import { FaEdit, FaTrash } from "react-icons/fa";
import { useSelector, useDispatch } from "react-redux";
import {
  setTitle,
  setSeason,
  setEpisode,
  updateAnime,
  deleteAnime,
} from "../../../features/anime/animeSlice";
import "./Anime.css";
// eslint-disable-next-line react/prop-types
export default function Anime({ title, season, episode }) {
  const dispatch = useDispatch();
  const animeTitle = useSelector((state) => state.anime.anime.title);
  const animeSeason = useSelector((state) => state.anime.anime.season);
  const animeEpisode = useSelector((state) => state.anime.anime.episode);

  const handleEdit= (e) => {
    e.preventDefault();
    dispatch(
      updateAnime({
        title: animeTitle,
        season: animeSeason,
        episode: animeEpisode,
      })
    );
    dispatch(setTitle(""));
    dispatch(setSeason(""));
    dispatch(setEpisode(""));
  };

  const handleSelect = (e) => {
    e.preventDefault();
    dispatch(setTitle(title));
    dispatch(setSeason(season));
    dispatch(setEpisode(episode));
  };

  return (
    <div className="Anime">
      <div onClick={handleSelect}>
        <h2>{title}</h2>
        <h3>
          S{season} E{episode}
        </h3>
      </div>
      <div className="ButtonGroup">
        <button className="Btn EditButton" onClick={handleEdit}>
          <FaEdit />
        </button>
        <button className="Btn DeleteButton" onClick={() => dispatch(deleteAnime(title))}>
          <FaTrash />
        </button>
      </div>
    </div>
  );
}
