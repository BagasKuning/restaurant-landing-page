/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      // Palette comes from the logo (deep teal + cyan) and the menu card's
      // cream paper. Citrus is the only accent: prices and the hero price tag.
      colors: {
        paper: "#F6F2EA",
        sand: "#ECE5D8",
        ink: "#1B2B2D",
        teal: {
          DEFAULT: "#104850",
          dark: "#0B343A",
        },
        cyan: "#1AA2C0",
        citrus: "#F0B44C",
      },
      fontFamily: {
        // Fraunces: warm, soft serif that matches a café menu card.
        // Rubik: the project's original body face, kept for continuity.
        display: ['"Fraunces"', "Georgia", "serif"],
        sans: ['"Rubik"', "system-ui", "sans-serif"],
      },
      maxWidth: {
        page: "1240px",
      },
    },
  },
  plugins: [],
};
