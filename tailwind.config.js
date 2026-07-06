const colors = require("tailwindcss/colors");
const rotateDegrees = [0, 1, 2, 3, 6, 12, 45, 90, 180, 360];
const rotateAxes = ['x', 'y']; // For 3D rotations

module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "node_modules/preline/dist/*.js"
  ],
  darkMode: "class",
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
    },
    extend: {
      fontFamily: {
        sans: ['"TT Commons"', 'sans-serif'],
      
      },
      fontSize: {
        "5xl": "2.75rem",
      },
      borderRadius: {
        'custom': '300px 300px 35px 35px',
      },
      zIndex: {
        60: "60",
        70: "70",
      },
      colors: {
        primary: {
          indigo: "rgb(var(--primary-indigo) / <alpha-value>)",
          "indigo-hover": "rgb(var(--primary-indigo-hover) / <alpha-value>)",
          "indigo-light": "rgb(var(--primary-indigo-light) / <alpha-value>)",
          "indigo-dark": "rgb(var(--primary-indigo-dark) / <alpha-value>)",
          pink: "rgb(var(--primary-pink) / <alpha-value>)",
          "pink-hover": "rgb(var(--primary-pink-hover) / <alpha-value>)",
          "pink-2": "rgb(var(--primary-pink-2) / <alpha-value>)",
          "pink-2-hover": "rgb(var(--primary-pink-2-hover) / <alpha-value>)",
          red: "rgb(var(--primary-red) / <alpha-value>)",
          "red-hover": "rgb(var(--primary-red-hover) / <alpha-value>)",
          "red-light": "rgb(var(--primary-red-light) / <alpha-value>)",
          orange: "rgb(var(--primary-orange) / <alpha-value>)",
          "orange-hover": "rgb(var(--primary-orange-hover) / <alpha-value>)",
          green: "rgb(var(--primary-green) / <alpha-value>)",
          "green-light": "rgb(var(--primary-green-light) / <alpha-value>)",
          "green-dark": "rgb(var(--primary-green-dark) / <alpha-value>)",
          blue: "rgb(var(--primary-blue) / <alpha-value>)",
          "blue-hover": "rgb(var(--primary-blue-hover) / <alpha-value>)",
          purple: "rgb(var(--primary-purple) / <alpha-value>)",
        },
        secondary: {
          pink: "rgb(var(--secondary-pink) / <alpha-value>)",
          purple: "rgb(var(--secondary-purple) / <alpha-value>)",
          yellow: "rgb(var(--secondary-yellow) / <alpha-value>)",
          emerald: "rgb(var(--secondary-emerald) / <alpha-value>)",
          blue: "rgb(var(--secondary-blue) / <alpha-value>)",
        },
        "custom-color1": "rgb(238,231,247)",
        "custom-color2": "rgb(226,245,244)",
        "custom-color3": "rgba(15,6,59,1)",
        "custom-color4": "rgba(2,6,23,1)",
        "custom-color5": "rgba(44,214,230,1)",
        "custom-color6": "rgba(13,173,188,1)",
      },
      keyframes: {
        "animation-vertical1": {
          "0%": { transform: "translateY(0)" },
          "100%": { transform: "translateY(30px)" },
        },
        "animation-horizontal1": {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(50px)" },
        },
        "animation-rotate": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(-360deg)" },
        },
        "animation-scale": {
          "0%": { transform: "scale(1)" },
          "100%": { transform: "scale(1.4)" },
        },
      },
      animation: {
        "animation-vertical1": "animation-vertical1 3s infinite alternate",
        "animation-horizontal1": "animation-horizontal1 3s infinite alternate",
        "animation-rotate": "animation-rotate 60s linear infinite",
        "animation-scale": "animation-scale 3s ease-in-out infinite alternate",
      },
    },
  },
  plugins: [
    require("@tailwindcss/forms"),
    require("tailwind-scrollbar"),
    function ({ addUtilities }) {
      const rotateUtilities = {};

      // 2D rotation utilities
      rotateDegrees.forEach((deg) => {
        rotateUtilities[`.rotate-${deg}`] = {
          transform: `rotate(${deg}deg)`,
        };
        rotateUtilities[`.-rotate-${deg}`] = {
          transform: `rotate(-${deg}deg)`,
        };
      });

      // 3D rotation utilities
      rotateAxes.forEach((axis) => {
        rotateDegrees.forEach((deg) => {
          rotateUtilities[`.rotate-${axis}-${deg}`] = {
            transform: `rotate${axis.toUpperCase()}(${deg}deg)`,
          };
          rotateUtilities[`.-rotate-${axis}-${deg}`] = {
            transform: `rotate${axis.toUpperCase()}(-${deg}deg)`,
          };
        });
      });

      addUtilities(rotateUtilities, ["responsive", "hover"]);
    },
  ],
};
