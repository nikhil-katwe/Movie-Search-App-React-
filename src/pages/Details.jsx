import NavBar from "../components/Navbar.jsx";
import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import Cast from "../components/Cast.jsx";
import Loader from "../components/Loader";
export default function Details() {

  const api_key = import.meta.env.VITE_TMDB_API_KEY;
  const [data, setData] = useState(null);
  const imageUrl = `https://image.tmdb.org/t/p/original${data?.poster_path}`
  const { mediaType, id } = useParams();
  console.log(mediaType, id);
  console.log(data);


  useEffect(() => {
    async function getData() {
      const response = await fetch(`https://api.themoviedb.org/3/${mediaType}/${id}?api_key=${api_key}&append_to_response=credits`);
      if (!response.ok)
        throw new Error("Could not fetch data");
      const data = await response.json();
      console.log(data);
      setData(data);
    }

    const timer = setTimeout(() => {
      getData();
    }, 400);

    return () => clearTimeout(timer);

  }, [mediaType, id]);



  return (
    <>
      {!data ? <div className="details-loader-container"><Loader /></div> : <>
        <NavBar />
        <div className="details-main" style={{ backgroundImage: `url(https://image.tmdb.org/t/p/original${data.backdrop_path})` }}>
          <div className="details">
            <div className="details-info">
              <p className="details-info-title">{data.name || data.original_title}</p>
              <p className="details-info-overview">{data.overview}</p>
              <Link className = "trailer-link">Watch Trailer</Link> <Link className = "favorite-link"></Link>
              <div className="details-info2">
                <div className="details-info2-child1"><p>{data.vote_average}/10</p></div>
                <div className="details-info2-child2"><p>{data.runtime ? `${data.runtime}m` : `${data.number_of_seasons} seasons`} </p></div>
                <div className="details-info2-child3">{data?.genres?.map((genre) => <span>{genre.name}</span>)}</div>
              </div>
            </div>
            <div className="details-image">
              <img src={imageUrl} />
            </div>
          </div>

          <div className="cast-display">
            Cast
          </div>

          <div className="details-cast">
            {data?.credits?.cast?.map((item) => {
              return <Cast data={item} />
            }).slice(0, 15)}
          </div>
        </div>
      </>}
    </>

  )
}