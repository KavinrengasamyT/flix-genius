// gemini.js
import { GoogleGenerativeAI } from "@google/generative-ai";
import { OPENAI_API_KEY } from "./constants";

const genAI = new GoogleGenerativeAI(OPENAI_API_KEY);

export default genAI;
