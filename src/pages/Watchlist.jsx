import NavBar from "../components/Navbar";
import WatchlistCard from "../components/WatchlistCard";
import {useState} from "react";
export default function Watchlist(){
  const watchlistCart = JSON.parse(localStorage.getItem("watchlist")) || [];
  console.log(watchlistCart);
  const [watchlist,setWatchlist] = useState(watchlistCart);
  console.log(watchlistCart);

  function removeWatchlist(id){
    const newCart = watchlistCart.filter((item) => item.id !== id);
    localStorage.setItem("watchlist",JSON.stringify(newCart));
    setWatchlist(newCart); 
  }

  if(watchlist.length === 0){
    return (
      <div className = "no-watchlist">
        <NavBar />
        <p className = "watchlist-empty">Your watchlist is empty.</p>
      </div>
    )
  }

  return (
    <div className = "watchlist">
      <NavBar />
      <p className = "your-watchlist">Your Watchlist</p>
      <div className = "watchlist-main1">
        <div  className = "watchlist-main2">
          {watchlist.map((item) => {
            return <WatchlistCard data = {item} removeWatchlist = {removeWatchlist}/>
          })}
          
        </div>
      </div>
 
    </div>
  )
}