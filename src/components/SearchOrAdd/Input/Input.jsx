import { useSelector, useDispatch } from "react-redux";
import { setSearchItem, setTitle, setSeason, setEpisode } from "../../../features/anime/animeSlice";
import "./Input.css";

export default function Input() {
  const title = useSelector((state) => state.anime.anime.title);
  const season = useSelector((state) => state.anime.anime.season);
  const episode = useSelector((state) => state.anime.anime.episode);
  const dispatch = useDispatch()

  const handleSearch = () => {
    dispatch(setSearchItem({title, season, episode}))
  };

  return (
    <div className="Input">
      <input type="text" value={title} onChange={(e) => dispatch(setTitle(e.target.value))} onKeyUp={handleSearch} placeholder="Title" />
      <input type="number" value={season} onChange={(e) => dispatch(setSeason(e.target.value))} onKeyUp={handleSearch} placeholder="Season" />
      <input type="number" value={episode} onChange={(e) => dispatch(setEpisode(e.target.value))} onKeyUp={handleSearch} placeholder="Episode" />
    </div>
  )
}
