import type {Config} from "tailwindcss"
const config: Config = {
    darkMode: "class",
    content: [
      "./app/**/*.{ts,tsx,js,jsx}",
      "./components/**/*.{ts,tsx,js,jsx}",
      "./pages/**/*.{ts,tsx,js,jsx}",
    ],
  
    theme: {
      container: {
        center: true,
        padding: "1.5rem",
        screens: {
          sm: "600px",
          md: "728px",
          lg: "984px",
          xl: "1240px",
          "2xl": "1496px",
        },
      },
  
      extend: {
        /**
         * ------------------------------------------------
         * COLORS (Using CSS Variables — recommended)
         * ------------------------------------------------
         * Easy to swap themes, support dark/light mode,
         * works with design tokens, widely used in industry.
         */
        colors: {
  
          primary: {
            DEFAULT: "#3E2723",
          },
          secondary: {
            DEFAULT: "#9E9E9E",
          },
  
        },
  
        /**
         * ------------------------------------------------
         * TYPOGRAPHY
         * ------------------------------------------------
         */
        fontFamily: {
          "work-sans": ["var(--font-work-sans)", "sans-serif"]
        },
  
        /**
         * ------------------------------------------------
         * KEYFRAMES & ANIMATIONS (Industry common ones)
         * ------------------------------------------------
         */
        keyframes: {
          "accordion-down": {
            from: { height: 0 },
            to: { height: "var(--radix-accordion-content-height)" },
          },
          "accordion-up": {
            from: { height: "var(--radix-accordion-content-height)" },
            to: { height: 0 },
          },
        },
        animation: {
          "accordion-down": "accordion-down 0.2s ease-out",
          "accordion-up": "accordion-up 0.2s ease-out",
        },
  
        /**
         * ------------------------------------------------
         * SHADOWS
         * ------------------------------------------------
         */
        boxShadow: {
          sm: "0 1px 3px rgba(0,0,0,0.1)",
          md: "0 4px 6px rgba(0,0,0,0.1)",
          lg: "0 10px 15px rgba(0,0,0,0.1)",
          xl: "0 20px 25px rgba(0,0,0,0.1)",
        },
      },
    },
  
    plugins: [
      require("@tailwindcss/typography"),
      require("tailwindcss-animate"),
    ],
  };

  export default config
  