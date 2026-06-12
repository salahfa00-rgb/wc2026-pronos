/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        pitch: '#0a3d23',
        pitchLight: '#15803d',
        gold: '#facc15',
      },
    },
  },
  plugins: [],
};
