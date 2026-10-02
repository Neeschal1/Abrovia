/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],

  theme: {
    extend: {
      fontFamily: {
        sans: ["Poppins", "sans-serif"],
        poppins: ["Poppins", "sans-serif"],
      },

      colors: {
        primary: "#3157E8",
        primarydark: "#2341B8",
        primarylight: "#EAF0FF",
        secondary: "#F5A524",
        secondarydark: "#D98A08",
        tertiary: "#F2F1FF",
        background: "#FAFBFF",
        surface: "#FFFFFF",
        text: "#111827",
        mutedtext: "#667085",
        border: "#E6E8F0",
        success: "#16A36A",
        error: "#E5484D",
      },

      fontSize: {
        screenname: "32px",
        heading: "18px",
        subheading: "16px",
        description: "14px",
        hobbies: "10px",
      },

      padding: {
        screen: "40px",
        midscreen: "10px",
      },

      borderRadius: {
        button: "20px",
      },

      spacing: {
        extrasmall: "4px",
        small: "8px",
        mid: "16px",
        large: "24px",
        extralarge: "32px",
      },
    },
  },

  plugins: [],
};