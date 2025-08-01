import React, { useEffect } from "react";
import GPTsearchBar from "./GPTsearchBar";
import GPTmovieSuggestion from "./GPTmovieSuggestion";
import { useDispatch } from "react-redux";
import { resetSuggestions } from "../utils/gptSlice";

const GPTsearch = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    // Reset GPT movie suggestions every time GPTsearch is opened
    dispatch(resetSuggestions());
  }, [dispatch]);

  return (
    <div>
      <img
        src="https://www.pcworld.com/wp-content/uploads/2025/06/Netflix-Hintergrund-1.jpg?quality=50&strip=all"
        alt="Background"
        className="fixed w-full h-full object-cover -z-10"
      />
      <GPTsearchBar />
      <GPTmovieSuggestion />
    </div>
  );
};

export default GPTsearch;
