/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        ink: "#132A3A",       // deep navy - primary text/ink
        mist: "#EFF4F3",      // pale sky background
        teal: "#1F6F6B",      // deep teal - secondary
        amber: "#E8914D",     // sunset amber - primary accent
        coral: "#E4572E",     // coral - highlight/CTA
        paper: "#FBFAF7",     // card background
        dusk: "#0D1F2D",      // dark mode background
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        body: ["Plus Jakarta Sans", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      backgroundImage: {
        "route-dash":
          "repeating-linear-gradient(to bottom, transparent 0 6px, currentColor 6px 12px)",
      },
    },
  },
  plugins: [],
};
