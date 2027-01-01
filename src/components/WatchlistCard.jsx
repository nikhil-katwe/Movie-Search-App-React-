import { Link } from "react-router-dom";
export default function WatchlistCard({ data, removeWatchlist }) {
  let imageURL = `https://image.tmdb.org/t/p/w500${data.poster_path}`;
  return (
    <Link to={`/details/${data.id}/${data.media_type}`} className="watchlist-card">
      <div className="watchlist-card-image"><img src={imageURL} /></div>
      <div className="watchlist-card-details">
        <button onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          removeWatchlist(data.id);

        }}>remove</button>
        <p>{data.original_title || data.name}</p>
      </div>
    </Link>
  )
}