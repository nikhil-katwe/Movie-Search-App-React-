import { Link } from "react-router-dom";
import { useParams } from "react-router-dom";
export default function CategoryCards({ data, ref }) {
  const {mediaType,id,timeWindow} = useParams();


  const imageUrl = `https://image.tmdb.org/t/p/w500${data.poster_path}`;
  return (
    <Link className="category-card" to={`/details/${data.id}/${data.media_type || mediaType }`} ref={ref}>
      <div className="category-card-image-container">
        <img src={imageUrl} />
      </div>
      <div className="category-card-details-container">
        <div className="category-card-details-container-title">
          <p>{data.original_title || data.name}</p>
        </div>

        <div className="category-card-rating-date-container">
          <div className="category-card-rating-date-container-rating">⭐ {data.vote_average}</div>
          <div className="category-card-rating-date-container-date">
            {(data.release_date || data.first_air_date || "N/A").split("-")[0]}
          </div>
        </div>
      </div>
    </Link>
  );
}