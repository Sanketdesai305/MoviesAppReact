import React from 'react'
import "../css/Favorites.css";
import { useMovieContext } from '../contexts/useMovieContext';
import MovieCard from '../Components/MovieCard';

const Favorite = () => {
  const { favorites } = useMovieContext();
  
  if (favorites.length === 0) {
    return (
      <div className='favorites-empty'>
        <h2>
          No Favorite Movies yet,
        </h2> 
        <p>
          start adding movies to favorite and it appears here
        </p> 
      </div>
    );
  }

  return (
    <div className="favorites-container">
      <h2>Your Favorite Movies</h2>
      <div className="movies-grid">
        {favorites.map(movie =>
          <MovieCard movie={movie} key={movie.id}/>
        )}
      </div>
    </div>
  )
}

export default Favorite