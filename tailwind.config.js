/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors:{
        primary: "#000205",

      },
      fontFamily:{

      },
      container:{
        center: true,
        padding: {
          DEFAUT: "1rem",
          md: "1rem",
        }
      },
    },
  },
  plugins: [],
}

