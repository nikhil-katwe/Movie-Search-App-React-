import NavBar from "../components/Navbar.jsx";
import "../App.css";
import CategorySection from "../components/CategorySection.jsx";
import { useState } from "react";
import { useEffect } from "react";
import Loader from "../components/Loader";
export default function Home() {
  const api_key = import.meta.env.VITE_TMDB_API_KEY;
  const [moviesData, setData] = useState(null);
  console.log(moviesData);

  useEffect(() => {
    const controller = new AbortController();
    async function getMovies() {
      try {
        const urls = [
          `https://api.themoviedb.org/3/trending/movie/week?api_key=${api_key}`,
          `https://api.themoviedb.org/3/movie/popular?api_key=${api_key}`,
          `https://api.themoviedb.org/3/movie/top_rated?api_key=${api_key}`,
          `https://api.themoviedb.org/3/movie/upcoming?api_key=${api_key}`,
          `https://api.themoviedb.org/3/tv/popular?api_key=${api_key}`
        ]

        const responses = await Promise.all(
          urls.map((item) => fetch(item, { signal: controller.signal }))
        )

        if (responses.some(response => !response.ok)) {
          throw new Error("failed to fetch data");
        }

        const data = await Promise.all(responses.map(response => response.json()));

        setData({
          trending: data[0].results,
          popular: data[1].results,
          topRated: data[2].results,
          upcoming: data[3].results,
          popularTV: data[4].results
        })
      }
      catch (error) {
        console.log(error);
      }

    }
    const timer = setTimeout(() => {
      getMovies();

    },800)
    return () => {
      clearTimeout(timer);
      controller.abort();

    }
  }, [api_key])

  return (
    <div className="app">
      <NavBar />
      {!moviesData ? (<div className="home-loader-container"><Loader /></div>) : <div className="main-card">
        <div className="main-child">
          <img className="main-child-image" src={`https://image.tmdb.org/t/p/original${moviesData.popular[0].backdrop_path}`} />
          <div className="main-card-details">
            <p className="main-card-details-title">{moviesData.popular[0].title}</p>
            <p className="main-card-details-overview">{moviesData.popular[0].overview}</p>
          </div>
        </div>
      </div>
      }

      {moviesData && (
        <>
          <CategorySection mediatype="movie" category="trending" title="Trending" movieData={moviesData.trending} />
          <CategorySection mediatype="movie" category="popular" title="Popular Movies" movieData={moviesData.popular} />
          <CategorySection mediatype="movie" category="top_rated" title="Top Rated Movies" movieData={moviesData.topRated} />
          <CategorySection mediatype="movie" category="upcoming" title="Upcoming Movies" movieData={moviesData.upcoming} />
        </>
      )}

    </div>
  )
}