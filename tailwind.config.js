/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "var(--primary) !important",
        "primary-foreground": "var(--primary-foreground)",
        secondary: "var(--secondary) !important",
        "secondary-foreground": "var(--secondary-foreground)",
        lagai: "var(--lagai)",
        khai: "var(--khai)",
        active: "var(--active)",
        'active-foreground': "var(--active-foreground)",
        "lagai-khai-foreground": "var(--lagai-khai-foreground)",
      },
      backgroundImage: {
        'hero': "url('../public/banner.webp')",
        'mobHero': "url('../public/mobile_banner.webp')",
      },
    },
  },
  plugins: [
   require('daisyui'),
  ],
  darkMode: ["class"],
  daisyui: {
    themes: false, // false: only light + dark | true: all themes | array: specific themes like this ["light", "dark", "cupcake"]
    darkTheme: "dark", // name of one of the included themes for dark mode
    base: true, // applies background color and foreground color for root element by default
    styled: true, // include daisyUI colors and design decisions for all components
    utils: true, // adds responsive and modifier utility classes
    prefix: "", // prefix for daisyUI classnames (components, modifiers and responsive class names. Not colors)
    logs: true, // Shows info about daisyUI version and used config in the console when building your CSS
    themeRoot: ":root", // The element that receives theme color CSS variables
  },
}




// /** @type {import('tailwindcss').Config} */
// export default {
//   content: ["./src/**/*.{js,jsx,ts,tsx}"],
//   theme: {
//     extend: {
//       fontFamily: {
//         custom: ["casinoFont", "sans-serif"], // Add your custom font here
//       },
//       maxHeight: {
//         0: "0",
//         96: "24rem",
//       },
//       transitionProperty: {
//         "max-height": "max-height",
//       },
//       keyframes: {
//         blink: {
//           "0%, 100%": { opacity: "1" },
//           "50%": { opacity: "0" },
//         },
//         "zoom-in-out": {
//           "0%, 100%": { transform: "scale(1)" },
//           "50%": { transform: "scale(1.5)" },
//         },
//         slideIn: {
//           "0%": { transform: "translateX(-150%)", opacity: 0 }, // Start from off-screen (left)
//           "100%": { transform: "translateX(0)" }, // End at the original position (center)
//         },
//         "pulse-live-color": {
//           "0%, 100%": { backgroundColor: "#16a34a" }, // green-600
//           "50%": { backgroundColor: "#f97316" }, // orange-500
//         },
//       },
//       animation: {
//         blink: "blink 1.5s infinite",
//         "zoom-in-out": "zoom-in-out 5s infinite linear",
//         "slide-in": "slideIn 1s infinite ease-in-out", // Define a custom animation named 'slide-in'
//         "pulse-live-color": "pulse-live-color 2s ease-in-out infinite",
//       },
//       backgroundImage: {
//         "custom-gradient":
//           "linear-gradient(0deg, rgba(0, 0, 0, 0.39), rgba(0, 0, 0, 0.30))",
//       },
//       colors: {
//         primaryBackground: "var(--primary-background)",
//         primaryBackground90: "var(--primary-background90)",
//         secondaryBackground: "var(--secondary-background)",
//         secondaryBackground70: "var(--secondary-background70)",
//         secondaryBackground85: "var(--secondary-background85)",
//         textPrimary: "var(--textPrimary)",
//         textSecondary: "var(--textSecondary)",
//       },
//     },
//   },
//   plugins: [],
// };
