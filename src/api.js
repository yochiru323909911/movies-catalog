const MOVIES_URL = "http://localhost:3001/movies";

export async function getMovies() {
  const res = await fetch(MOVIES_URL);
  if (!res.ok)
    throw new Error(`Failed to fetch movies: ${res.status} ${res.statusText}`);
  return res.json();
}

export async function getMovie(id) {
  const res = await fetch(`${MOVIES_URL}/${id}`);
  if (!res.ok)
    throw new Error(`Failed to fetch movie: ${res.status} ${res.statusText}`);
  return res.json();
}

export async function createMovie(movie) {
  const res = await fetch(MOVIES_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(movie),
  });

  if (!res.ok)
    throw new Error(`Failed to create movie: ${res.status} ${res.statusText}`);

  return res.json();
}