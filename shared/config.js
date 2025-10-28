// shared/config.js
export const config = {
  userPort: import.meta.env.VITE_PORT || 5000,
  adminPort: import.meta.env.PORT || 3001,
  apiUrl: import.meta.env.VITE_API_URL || "http://localhost:3001",
};
