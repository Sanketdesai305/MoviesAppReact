import { useContext } from 'react';
import { MovieContext } from '../contexts/movieContext';

export const useMovieContext = () => useContext(MovieContext);