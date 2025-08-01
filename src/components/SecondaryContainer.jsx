import React from "react";
import { useSelector } from "react-redux";
import MovieList from "./MovieList";

const SecondaryContainer = () => {
  const movies = useSelector((store) => store.movies);

  return (
    <>
      {/* First row overlapping trailer with transparent-to-black fade */}
      <div className="relative -mt-52 z-30">
        <div className="bg-gradient-to-b from-transparent to-black pb-10 p-3">
          <MovieList
            title={"NowPlaying Movies"}
            movies={movies.nowPlayingMovies}
          />
        </div>
      </div>

      {/* Fully black background below */}
      <div className="bg-black p-3 ">
        <MovieList title={"Trending Movies"} movies={movies.trendingMovies} />
        <MovieList title={"Popular Movies"} movies={movies.popularMovies} />
        <MovieList title={"Upcoming Movies"} movies={movies.upcomingMovies} />
        <MovieList
          title={"Top Rated Movies"}
          movies={movies.nowPlayingMovies}
        />
      </div>
    </>
  );
};

export default SecondaryContainer;
