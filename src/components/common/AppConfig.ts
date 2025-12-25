export const AppConfig = {
  SecretKey: {
    LOCATION: import.meta.env.VITE_API_KEY_MAP,
  },
  IMG: {
    LOCATION: import.meta.env.VITE_IMAGE_BASE_URL,
  },
  GemeniKey: {
    LOCATION: import.meta.env.VITE_GEMINI_API_KEY,
  },
  GeminiEnpoint: {  
     LOCATION: import.meta.env.VITE_GEMINI_API_ENDPOINT,
  },
};
