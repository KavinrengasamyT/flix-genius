import { createSlice } from "@reduxjs/toolkit";

const gptSlice = createSlice({
  name: "gpt",
  initialState: {
    showGPT: false,
    gptMovies: null,
  },
  reducers: {
    toggleGPT: (state) => {
      state.showGPT = !state.showGPT;
    },
    addGPTMovies: (state, action) => {
      state.gptMovies = action.payload;
    },
    resetSuggestions: (state) => {
      state.gptMovies = null;
    },
  },
});

export const { toggleGPT, addGPTMovies, resetSuggestions } = gptSlice.actions;
export default gptSlice.reducer;
