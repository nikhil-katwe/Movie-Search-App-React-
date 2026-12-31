import "../App.css";
import { useParams } from "react-router-dom";
import { useState } from "react";
import { useEffect } from "react";
import NavBar from "../components/Navbar.jsx";
import Loader from "../components/Loader";
import CategoryCards from "../components/CategoryCards";

export default function Category() {
  const api_key = import.meta.env.VITE_TMDB_API_KEY;
  const { mediatype, category, title } = useParams();
  const [data, setData] = useState(null);


  useEffect(() => {
    async function getData() {
      try {
        const response = await fetch(`https://api.themoviedb.org/3/${mediatype}/${category}?api_key=${api_key}`);
        if (!response.ok) {
          throw new Error("no data");
        }
        const data = await response.json();
        const results = data.results;
        console.log(data);
        setData(results);

      } catch (error) {
        console.log(error);
      }
    }
    setTimeout(() => {
      getData();
    },1500)

  }, [api_key, category, mediatype])

  return (
    <>
      <NavBar />
      <div className="Category-page">
        <div className="category-page-genre"></div>
        <div className="main-category-page-container">
          <div className="category-display"><p>{title}</p></div>
          <div className="category-items">
            {data == null ? <Loader /> : (data.map((item) => {
              return <CategoryCards data={item} />
            }))}

          </div>
        </div>
      </div>
    </>

  )
}