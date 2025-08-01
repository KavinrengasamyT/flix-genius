import MovieCard from "./MovieCard";

const MovieList = ({ title, movies }) => {
  const filteredMovies =
    title === "NowPlaying Movies" && movies ? movies.slice(1) : movies;

  return (
    <div className="p-4">
      <h2 className="text-xl font-semibold text-white mb-3">{title}</h2>

      {/* container with horizontal scroll and hidden scrollbar */}
      <div
        className="flex overflow-x-auto overflow-y-hidden space-x-4"
        style={{
          scrollbarWidth: "none", // Firefox
          msOverflowStyle: "none", // IE & Edge
        }}
      >
        <style>{`
  div::-webkit-scrollbar {
    display: none;
  }
`}</style>

        {filteredMovies?.map((movie) => (
          <MovieCard key={movie.id} post={movie.poster_path} />
        ))}
      </div>
    </div>
  );
};

export default MovieList;
