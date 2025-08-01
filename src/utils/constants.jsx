export const Logo_URL =
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlC5LJQzbcpqdtnLZD8w4bBRNU3J-nuAqi9g&s";

export const API_OPTIONS = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization: import.meta.env.VITE_TMDB_KEY,
  },
};

export const IMG_CDN = "https://image.tmdb.org/t/p/w780/";
export const SUPPORTED_LANGUAGES = [
  { identifier: "en", name: "English" },
  { identifier: "tamil", name: "Tamil" },
  { identifier: "spanish", name: "Spanish" },
];

export const OPENAI_API_KEY = import.meta.env.VITE_OPENAI_API_KEY;
