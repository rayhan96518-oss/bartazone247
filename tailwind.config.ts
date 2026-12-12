import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: {
    colors: { ink: "#14251d", leaf: "#dff0dc", brand: "#b3262d", paper: "#fbfcf7", muted: "#68746d" },
    fontFamily: { sans: ["Arial", "Noto Sans Bengali", "sans-serif"] },
    boxShadow: { soft: "0 8px 30px rgba(20,37,29,.07)" }
  }},
  plugins: []
};
export default config;