import {Routes,Route} from "react-router-dom";
import Home from "./pages/Home";
import Category from "./pages/Category";
import Browse from "./pages/Browse";
import BrowseItems from "./components/BrowseItems";
import Details from "./pages/Details";
import Watchlist from "./pages/Watchlist";

export default function App(){
  return (
    <Routes>
      <Route path = "/" element = {<Home />}/>
      <Route path = "/category/:mediatype/:category/:title" element = {<Category />}/>
      
      <Route path = "/browse" element = {<Browse />}>

        <Route path = "trending/:mediaType/:timeWindow" element = {<BrowseItems />}/>
        <Route path = ":mediaType/:category" element = {<BrowseItems />}/>

      </Route>

      <Route path = "/details/:id/:mediaType" element = {<Details/>}/>
      <Route path = "/watchlist" element = {<Watchlist />}/>
    </Routes>
  )
}