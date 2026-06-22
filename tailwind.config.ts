import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#172029",
        mist: "#f6f8f7",
        line: "#dce4df",
        pine: "#26544a",
        slateblue: "#314866",
        brass: "#a5793d"
      },
      boxShadow: {
        soft: "0 18px 50px rgba(23, 32, 41, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;
