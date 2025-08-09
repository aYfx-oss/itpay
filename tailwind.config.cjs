/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,ts}"],
  theme: {
    extend: {
      colors: {
        primary: "#0c1f6f",
        secondary: "#00252d",
        accent: "#e69e3b",
        neutral: "#6e3a51",
        "base-100": "#001f54",
      },
      fontFamily: {
        sans: ["Poppins", "sans-serif"],
      },
    },
  },
  plugins: [require("daisyui")],
  daisyui: {
    themes: [
      {
        deepwaves: {
          primary: "#0c1f6f",
          secondary: "#00252d",
          accent: "#e69e3b",
          neutral: "#6e3a51",
          "base-100": "#001f54",
        },
      },
    ],
  },
};
