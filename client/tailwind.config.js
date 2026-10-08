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
        primarylight: "var(--ab-primarylight)",
        secondary: "#F5A524",
        secondarydark: "#D98A08",
        tertiary: "var(--ab-tertiary)",
        background: "var(--ab-bg)",
        surface: "var(--ab-surface)",
        text: "var(--ab-text)",
        mutedtext: "var(--ab-muted)",
        border: "var(--ab-border)",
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