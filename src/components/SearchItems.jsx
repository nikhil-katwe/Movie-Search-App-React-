import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
export default function SearchItems({ input }) {

  const [data, setData] = useState(null);
  const api_key = import.meta.env.VITE_TMDB_API_KEY;

  const [debouncedInput, setDebouncedInput] = useState(input);

  console.log(data);

  let results = data?.filter((item) => item.media_type !== "person").map((item) => {
    return <Link to={`/details/${item.id}/${item.media_type}`}>{item.title || item.name}</Link>
  })



  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedInput(input);
    }, 400);
    return () => clearTimeout(timer);
  }, [input])

  useEffect(() => {
    const controller = new AbortController();
    async function getData() {
      const response = await fetch(`https://api.themoviedb.org/3/search/multi?api_key=${api_key}&query=${encodeURIComponent(debouncedInput)}`, { signal: controller.signal });
      const data = await response.json();
      setData(data.results);
    }
    getData();
    return () => controller.abort();
  }, [debouncedInput]);

  if (data?.length == 0) {
    return (
      <div className="navbar-results-container">

      </div>
    )
  }

  return (
    <div className="navbar-results-container active">
      {results}
    </div>
  )
}