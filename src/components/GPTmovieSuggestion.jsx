import React from "react";
import { useSelector } from "react-redux";
import MovieCard from "./MovieCard";
import Loading from "./Loading";

const GPTmovieSuggestion = () => {
  const gptMovies = useSelector((store) => store.gpt.gptMovies);

  if (!gptMovies || gptMovies.length === 0) return;

  return (
    <div className="p-4">
      <h2 className="text-xl font-semibold text-white mb-3">AI Suggestions</h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {gptMovies.map((movie) => (
          <MovieCard key={movie.id} post={movie.posterPath} />
        ))}
      </div>
    </div>
  );
};

export default GPTmovieSuggestion;
