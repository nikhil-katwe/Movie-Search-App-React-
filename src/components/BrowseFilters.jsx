import { NavLink, useMatch, useParams } from "react-router-dom";

export default function BrowseFilters() {
  const { timeWindow, mediaType } = useParams();
  const active3 = useMatch("/browse/trending/all/*");
  const active4 = useMatch("/browse/trending/movie/*");
  const active5 = useMatch("/browse/trending/tv/*");
  const moviePopular = useMatch("/browse/movie/popular");
  const movieTopRated = useMatch("/browse/movie/top_rated");
  const movieUpcoming = useMatch("/browse/movie/upcoming");
  const movieNowPlaying = useMatch("/browse/movie/now_playing");
  const tvPopular = useMatch("/browse/tv/popular");
  const tvTopRated = useMatch("/browse/tv/top_rated");
  const tvAiringToday = useMatch("/browse/tv/airing_today");
  const tvOnTheAir = useMatch("/browse/tv/on_the_air");
  
  if (timeWindow) {
    return (
      <div className="browse-filters">
        <div className="browse-filters-title">
          <div><p>Trending</p></div>
          <div>
            <NavLink className={() => timeWindow === "week" ? "browse-filter-active" : ""} to={`/browse/trending/${mediaType}/week`}>Week</NavLink>
            <NavLink className={() => timeWindow === "day" ? "browse-filter-active" : ""} to={`/browse/trending/${mediaType}/day`}>Today</NavLink>
          </div>
        </div>
        <div className="browse-filters-buttons">
          <NavLink className={() => active3 ? "browse-filter-active" : ""} to="/browse/trending/all/week">All</NavLink>
          <NavLink className={() => active4 ? "browse-filter-active" : ""} to="/browse/trending/movie/week">Movies</NavLink>
          <NavLink className={() => active5 ? "browse-filter-active" : ""} to="/browse/trending/tv/week">TV shows</NavLink>
        </div>
      </div>
    )
  }
  if (mediaType === "movie") {
    return (
      <div className="browse-filters">
        <div className="browse-filters-title">
          <div><p>Movies</p></div>
        </div>
        <div className="browse-filters-buttons">
          <NavLink className={() => moviePopular ? "browse-filter-active" : ""} to="/browse/movie/popular">Popular</NavLink>
          <NavLink className={() => movieTopRated ? "browse-filter-active" : ""} to="/browse/movie/top_rated">Top rated</NavLink>
          <NavLink className={() => movieUpcoming ? "browse-filter-active" : ""} to="/browse/movie/upcoming">Upcoming</NavLink>
          <NavLink className={() => movieNowPlaying ? "browse-filter-active" : ""} to="/browse/movie/now_playing">Now playing</NavLink>
        </div>
      </div>
    )
  }
  else {
    return (
      <div className="browse-filters">
        <div className="browse-filters-title">
          <div><p>TV shows</p></div>
        </div>
        <div className="browse-filters-buttons">
          <NavLink className={() => tvPopular ? "browse-filter-active" : ""} to="/browse/tv/popular">Popular</NavLink>
          <NavLink className={() => tvTopRated ? "browse-filter-active" : ""} to="/browse/tv/top_rated">Top rated</NavLink>
          <NavLink className={() => tvAiringToday ? "browse-filter-active" : ""} to="/browse/tv/airing_today">Airing Today</NavLink>
          <NavLink className={() => tvOnTheAir ? "browse-filter-active" : ""} to="/browse/tv/on_the_air">On the air</NavLink>
        </div>
      </div>

    )
  }

}