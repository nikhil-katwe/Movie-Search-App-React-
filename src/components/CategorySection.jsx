import HomeCards from "./HomeCards"
import { Link } from "react-router-dom"

export default function CategorySection({movieData,title,mediatype,category}){
  if(movieData == null){
    return (
      <p>Fetching data</p>
    )
  }
  const movieCards = movieData.map((item) => {
    return <HomeCards cardData = {item}/>
  })

  return (
    <div className = "category-container">
      <div className = "category-child">
        <div className = "top-category-name">
          <div><p>{title}</p></div>
          <div>
            <Link className = "view-more" to = {`/category/${mediatype}/${category}/${title}`} >View more</Link>
          </div>
        </div>
        <div className = "category-cards">
          {movieCards} 
        </div>
      </div>
    </div>
  )
}