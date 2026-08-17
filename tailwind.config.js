/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#10B981",
          light: "#34D399",
          dark: "#059669",
        },
        secondary: {
          DEFAULT: "#14B8A6",
        },
        accent: {
          DEFAULT: "#3B82F6",
        },
        warning: {
          DEFAULT: "#F59E0B",
        },
        danger: {
          DEFAULT: "#EF4444",
        },
      },
    },
  },
  plugins: [],
};
