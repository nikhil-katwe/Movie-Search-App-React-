import { NavLink } from "react-router-dom";
import { useMatch } from "react-router-dom";
import { useState } from "react";
import SearchItems from "./SearchItems";
export default function NavBar() {
  const active = useMatch("/browse/trending/*");
  const active2 = useMatch("/browse/movie/*");
  const active3 = useMatch("/browse/tv/*");
  const active4 = useMatch("/watchlist/*");

  const [input, setInput] = useState("");
  console.log(input);



  return (
    <div className="navbar2">
      <div className="navbar2-name"><NavLink to="/">Movie<span>Guide</span></NavLink></div>
      <div className="navbar2-buttons-container">

        <NavLink className={() => active ? "navbar2-link button-on" : "navbar2-link button-off"} to="/browse/trending/all/week">
          Trending
        </NavLink>
        <NavLink className={() => active2 ? "navbar2-link button-on" : "navbar2-link button-off"} to="/browse/movie/popular">
          Movies
        </NavLink>
        <NavLink className={() => active3 ? "navbar2-link button-on" : "navbar2-link button-off"} to="/browse/tv/popular">
          TV shows
        </NavLink>
        <NavLink className={() => active4 ? "navbar2-link button-on" : "navbar2-link button-off"} to="/watchlist">
          Watchlist
        </NavLink>

      </div>
      <div className="navbar2-search-container" >
        {input.trim().length > 0 && <SearchItems input = {input}/>}
        
        <input value={input} placeholder="Search..." onChange={(e) => setInput(e.target.value)} />
      </div>
    </div>
  )
}