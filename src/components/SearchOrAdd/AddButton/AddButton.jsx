import { useSelector, useDispatch } from 'react-redux';
import { addAnime } from '../../../features/anime/animeSlice';
import { FaPlus } from "react-icons/fa";
import "./AddButton.css"
export default function AddButton() {
  const anime = useSelector((state) => state.anime.newItem);
  const dispatch = useDispatch();
  const handleClick = () => {
    dispatch(addAnime(anime));
  }
  return (
    <button className='AddButton' onClick={handleClick}><FaPlus /></button>
  )
}
