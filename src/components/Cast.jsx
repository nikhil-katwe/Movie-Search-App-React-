export default function Cast({data}){
  return (
    <div className = "cast-container" style = {{backgroundImage: `url(https://image.tmdb.org/t/p/original${data.profile_path})`}}>
      <div className = "cast-container-details">
        <p className = "cast-container-details-name">{data.name}</p>
        <p className = "cast-container-details-character">{data.character}</p>
      </div>
    </div>
  )
}