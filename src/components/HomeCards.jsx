export default function HomeCards({cardData}){
  const imageUrl = `https://image.tmdb.org/t/p/w500${cardData.poster_path}`
  return (
    <div className = "card">
      <div className = "card-image">
        <img src = {imageUrl}/>
      </div>
      <div className = "card-details"><p>{cardData.original_title}</p></div>
    </div>
  )
}