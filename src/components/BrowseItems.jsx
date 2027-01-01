import CategoryCards from "./CategoryCards";
import { useParams } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import Loader from "./Loader";
import BrowseFilters from "./BrowseFilters";
import LoadMoreButton from "./LoadMoreButton";

export default function BrowseItems() {
  const api_key = import.meta.env.VITE_TMDB_API_KEY;
  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [totalPages, setTotalPages] = useState(1);

  const newItemsRef = useRef(null);
  const [newItemsStartIndex, setNewItemsStartIndex] = useState(0);

  const { mediaType, category, timeWindow } = useParams();


  let endpoint;

  if (timeWindow) {
    endpoint = `trending/${mediaType}/${timeWindow}`;
  } else {
    endpoint = `${mediaType}/${category}`;
  }

  const url = `https://api.themoviedb.org/3/${endpoint}?api_key=${api_key}&page=${page}`;

  const categoryKey = `${mediaType}-${category}-${timeWindow}`;
 

  // Track which category the current data belongs to
  const [activeCategoryKey, setActiveCategoryKey] = useState(categoryKey);

  // Reset when the category changes
  useEffect(() => {
    setData([]);
    setPage(1);
    setTotalPages(1);
    setLoading(true);

    setNewItemsStartIndex(0);
    newItemsRef.current = null;

    setActiveCategoryKey(categoryKey);

  }, [categoryKey]);

  useEffect(() => {

    // Don't fetch until the category and page are synchronized
    if (activeCategoryKey !== categoryKey) return;

    const controller = new AbortController();

    async function getData() {
      setLoading(true);

      try {
        const response = await fetch(url, {
          signal: controller.signal
        });

        if (!response.ok) {
          throw new Error("Failed to fetch data");
        }

        const responseData = await response.json();

        if (controller.signal.aborted) return;

        const result = responseData.results;

        setData((prevData) => {
          return page === 1
            ? result
            : [...prevData, ...result];
        });

        setTotalPages(responseData.total_pages);

      } catch (error) {
        if (error.name !== "AbortError") {
          console.error(error);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    const timer = setTimeout(() => {
      getData();
    }, 400);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };

  }, [url, page, categoryKey, activeCategoryKey]);

  useEffect(() => {
    if (page > 1 && !loading && newItemsRef.current) {
      newItemsRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  }, [data, loading, page]);


  function LoadMoreData() {
    if (!loading && page < totalPages) {

      // Remember where the new cards will begin
      setNewItemsStartIndex(data.length);

      // Clear the previous DOM reference
      newItemsRef.current = null;

      setPage((prevPage) => prevPage + 1);
    }
  }

  return (
    <div className="browse-main-container">

      {!loading && <BrowseFilters />}

      <div className="browse-main-child">

        {data.map((item, index) => (
          <CategoryCards
            mediaType = {mediaType}
            key={item.id}
            data={item}
            ref={
              index === newItemsStartIndex
                ? newItemsRef
                : null
            }
          />
        ))}

        {loading && <Loader />}

      </div>

      {!loading && page < totalPages && (
        <LoadMoreButton loadMore={LoadMoreData} />
      )}

    </div>
  );
}



