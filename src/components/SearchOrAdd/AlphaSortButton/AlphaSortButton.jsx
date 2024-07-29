import { useSelector, useDispatch } from 'react-redux';
import { alphaSortList } from '../../../features/anime/animeSlice';
import { FaSortAlphaDown, FaSortAlphaUp } from "react-icons/fa";
import "./AlphaSortButton.css"
export default function AlphaSortButton() {
  const alphaSort = useSelector((state) => state.anime.alphaSort);
  const dispatch = useDispatch();

  const handleClick = () => {
    dispatch(alphaSortList(!alphaSort));
  }

  return (
    <button className='AddButton' onClick={handleClick}>
      {alphaSort ? <FaSortAlphaDown /> : <FaSortAlphaUp />}
    </button>
  )
}
