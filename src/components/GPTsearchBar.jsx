import React, { useRef } from "react";
import lang from "../utils/languageConstants";
import { useDispatch, useSelector } from "react-redux";
import genAI from "../utils/Gemini";
import { API_OPTIONS } from "../utils/constants";
import { addGPTMovies } from "../utils/gptSlice";

const GPTsearchBar = () => {
  const langKey = useSelector((store) => store.config.lang);
  const searchText = useRef();
  const dispatch = useDispatch();

  const searchTMDB = async (movie) => {
    try {
      const response = await fetch(
        `https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(
          movie
        )}&include_adult=false&language=ta-IN&page=1`,
        API_OPTIONS
      );

      if (!response.ok) {
        console.warn(`TMDB fetch failed for: ${movie}`);
        return [];
      }

      const json = await response.json();
      return json.results || [];
    } catch (error) {
      console.error(`Error fetching TMDB for: ${movie}`, error);
      return [];
    }
  };

  const handleGPTSearchClick = async () => {
    const gptQuery =
      "Act as a Movie Recommendation System and suggest 15 movies based on the query -> " +
      searchText.current.value +
      ". Respond with only the movie titles and their release dates in this exact format: Title (YYYY-MM-DD), comma separated. Example: Master (2021-01-13), Vikram (2022-06-03), Leo (2023-10-19), Don (2022-05-13), Maanaadu (2021-11-25)";

    try {
      const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
      const result = await model.generateContent(gptQuery);
      const response = await result.response;
      const responseText = await response.text();

      console.log("Gemini Response:", responseText);

      const movies = responseText.split(",").map((item) => {
        const parts = item.trim().split(" (");
        const name = parts[0];
        const date = parts[1]?.replace(")", "");
        return { name, date };
      });

      const foundMovies = [];

      for (const movie of movies) {
        const tmdbResults = await searchTMDB(movie.name);

        if (tmdbResults.length === 0) {
          console.warn(`Skipped: ${movie.name} not found in TMDB`);
          continue;
        }

        const matchedMovie =
          tmdbResults.find((item) => item.release_date === movie.date) ||
          tmdbResults[0];

        foundMovies.push({
          id: matchedMovie.id,
          title: matchedMovie.title,
          releaseDate: matchedMovie.release_date,
          overview: matchedMovie.overview,
          posterPath: matchedMovie.poster_path,
          language: matchedMovie.original_language,
          rating: matchedMovie.vote_average,
        });
      }

      console.log("Filtered TMDB Results:", foundMovies);
      dispatch(addGPTMovies(foundMovies));
    } catch (error) {
      console.error("Error during GPT search:", error);
    }
  };

  return (
    <div className="pt-[10%] flex justify-center">
      <form
        className="bg-black grid grid-cols-12 w-1/2"
        onSubmit={(e) => e.preventDefault()}
      >
        <input
          ref={searchText}
          type="text"
          placeholder={lang[langKey].gptPlaceholder}
          className="p-4 m-4 col-span-9"
        />
        <button
          onClick={handleGPTSearchClick}
          className="px-4 py-2 m-4 col-span-3 bg-red-600 rounded-md font-bold cursor-pointer transition-transform duration-300 hover:bg-red-800 text-white hover:scale-105"
        >
          {lang[langKey].search}
        </button>
      </form>
    </div>
  );
};

export default GPTsearchBar;
