import { useSelector, useDispatch } from 'react-redux';
import { addAnime, setTitle, setSeason, setEpisode } from '../../../features/anime/animeSlice';
import { FaPlus } from "react-icons/fa";
import "./AddButton.css"
export default function AddButton() {
  const title = useSelector((state) => state.anime.anime.title);
  const season = useSelector((state) => state.anime.anime.season);
  const episode = useSelector((state) => state.anime.anime.episode);
  const dispatch = useDispatch();
  const handleClick = () => {
    dispatch(addAnime({ title, season, episode }));
    dispatch(setTitle(''));
    dispatch(setSeason(''));
    dispatch(setEpisode(''));
  }
  return (
    <button className='AddButton' onClick={handleClick}><FaPlus /></button>
  )
}
