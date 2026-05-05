import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#dc2626',   // red-600
          secondary: '#b91c1c', // red-700
          accent: '#ef4444',    // red-500
          danger: '#991b1b'     // red-800
        }
      },
    },
  },
  plugins: [],
};
export default config;
