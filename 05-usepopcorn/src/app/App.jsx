import { useEffect, useState } from "react";
import NavBar from "./components/NavBar";
import Search from "../shared/components/search/Search";
import NumResults from "../shared/components/search/NumResults";
import Box from "../shared/components/box/Box";
import MovieList from "../features/movieList/MovieList";
import WatchedSummary from "../features/watchedMovies/WatchedSummary";
import WatchedMoviesList from "../features/watchedMovies/WatchedMoviesList";
import Loader from "../shared/components/loader/Loader";
import ErrorMessage from "../shared/components/errorMessage/ErrorMessage";
import MovieDetails from "../features/movieDetails/MovieDetails";
import { useMovies } from "../shared/hooks/useMovies";

export default function App() {
  const [query, setQuery] = useState("");
  const [watched, setWatched] = useState(() => {
    const storedValue = localStorage.getItem("watched");
    return storedValue ? JSON.parse(storedValue) : [];
  });
  const [selectedMovieId, setSelectedMovieId] = useState(null);
  const { movies, isLoading, error } = useMovies(query);

  useEffect(() => {
    localStorage.setItem("watched", JSON.stringify(watched));
  }, [watched]);

  function handleSelectMovie(id) {
    setSelectedMovieId((selectedId) => (selectedId === id ? null : id));
  }

  function handleCloseMovie() {
    setSelectedMovieId(null);
  }

  function handleAddWatchedMovie(movie) {
    setWatched((prevWatched) => [...prevWatched, movie]);
  }

  function handleDeleteWatchedMovie(id) {
    setWatched((prevWatched) =>
      prevWatched.filter((movie) => movie.imdbID !== id),
    );
  }

  return (
    <>
      <NavBar>
        <Search query={query} setQuery={setQuery} />
        <NumResults movies={movies} />
      </NavBar>

      <main className="main">
        <Box>
          {isLoading && <Loader />}
          {!isLoading && !error && (
            <MovieList movies={movies} onSelectMovie={handleSelectMovie} />
          )}
          {error && <ErrorMessage message={error} />}
        </Box>

        <Box>
          {selectedMovieId ? (
            <MovieDetails
              selectedMovieId={selectedMovieId}
              watched={watched}
              onAddWatchedMovie={handleAddWatchedMovie}
              onCloseMovie={handleCloseMovie}
            />
          ) : (
            <>
              <WatchedSummary watched={watched} />
              <WatchedMoviesList
                watched={watched}
                onDeleteMovie={handleDeleteWatchedMovie}
              />
            </>
          )}
        </Box>
      </main>
    </>
  );
}
