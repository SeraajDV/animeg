import "./Anime.css"
export default function Anime({title, season, episode}) {
  return (
    <div className='Anime'>
      <h2>{title}</h2>
      <h3>{season}x{episode}</h3>
    </div>
  )
}
