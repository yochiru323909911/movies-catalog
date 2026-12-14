import { useState } from 'react';
import { NavLink, useSearchParams } from 'react-router';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getMovies, createMovie } from './api';

const Movies = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [title, setTitle] = useState('');
  const [year, setYear] = useState('');
  const [genreInput, setGenreInput] = useState('');

  const queryClient = useQueryClient();

  const { data: movies = [], isPending, isError, error } = useQuery({
    queryKey: ['movies'],
    queryFn: getMovies,
  });

  const addMovie = useMutation({
    mutationFn: createMovie,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['movies'] });
      setTitle('');
      setYear('');
      setGenreInput('');
    },
  });

  if (isPending) {
    return <div>Loading movies...</div>;
  }

  if (isError) {
    return <div>Error: {error.message}</div>;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    addMovie.mutate({
      title: title.trim(),
      year: year ? Number(year) : undefined,
      genre: genreInput.trim() || undefined,
    });
  };

  const genre = searchParams.get('genre');
  const filteredMovies = genre
    ? movies.filter((movie) => movie.genre === genre)
    : movies;

  return (
    <div>
      <h1>Movies</h1>
      <ul>
        {filteredMovies.map((movie) => (
          <li key={movie.id}>
            <NavLink to={`/movies/${movie.id}`}>{movie.title}</NavLink>
          </li>
        ))}
      </ul>

      <button onClick={() => setSearchParams({ genre: 'sci-fi' })}>Sci-Fi</button>
      <button onClick={() => setSearchParams({ genre: 'animation' })}>Animation</button>
      <button onClick={() => setSearchParams({ genre: 'drama' })}>Drama</button>
      <button onClick={() => setSearchParams({})}>All</button>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="text"
          placeholder="Year"
          value={year}
          onChange={(e) => setYear(e.target.value)}
        />
        <input
          type="text"
          placeholder="Genre"
          value={genreInput}
          onChange={(e) => setGenreInput(e.target.value)}
        />
        <button type="submit" disabled={addMovie.isPending}>
          {addMovie.isPending ? 'Adding...' : 'Add Movie'}
        </button>
      </form>
    </div>
  );
};

export default Movies;