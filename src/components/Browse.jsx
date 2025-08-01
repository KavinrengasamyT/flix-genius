import Header from "./Header";
import useNowPlayingMovies from "../hooks/useNowPlayingMovies";
import MainContainer from "./MainContainer";
import SecondaryContainer from "./SecondaryContainer";
import usePopularMovies from "../hooks/usePopularMovies";
import useTrendingMovies from "../hooks/useTrendingMovies";
import useUpcomingMovies from "../hooks/useUpcomingMovies";
import GPTsearch from "./GPTsearch";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { resetSuggestions } from "../utils/gptSlice";

const Browse = () => {
  const dispatch = useDispatch();
  const showGPT = useSelector((store) => store.gpt.showGPT);

  useEffect(() => {
    // Reset GPT suggestions when component mounts
    dispatch(resetSuggestions());
  }, [dispatch]);

  useNowPlayingMovies();
  usePopularMovies();
  useTrendingMovies();
  useUpcomingMovies();

  return (
    <div>
      <Header />
      {showGPT ? (
        <GPTsearch />
      ) : (
        <>
          <MainContainer />
          <SecondaryContainer />
        </>
      )}
    </div>
  );
};

export default Browse;
