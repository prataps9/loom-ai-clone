import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          500: "#6d5efc",
          600: "#5b4be0",
          700: "#4a3bc4"
        }
      }
    }
  },
  plugins: []
};

export default config;
