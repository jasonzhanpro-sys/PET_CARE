import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        leaf: {
          50: "#f4faf2",
          100: "#e3f2df",
          500: "#74a96f",
          600: "#568f5e",
          700: "#3e714c"
        },
        clay: "#df7f68",
        butter: "#efc86f",
        ink: "#24302c"
      },
      boxShadow: {
        soft: "0 18px 50px rgba(41, 64, 52, 0.14)"
      },
      fontFamily: {
        sans: ["Inter", "Microsoft YaHei", "PingFang SC", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;
