// tailwind.config.js
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
     extend: {
      colors: {
        // Legacy colors (keep for backward compatibility)
        primary: '#3765B5',
        primaryLighter: '#648CC4',
        // secondary: '#6EB530',
      },
    },
  },
  plugins: [],
}
