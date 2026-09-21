/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: '#F6DFB8',
          card: '#FAF0DF',
          hover: '#FCEFDB',
        },
        focusOrange: {
          DEFAULT: '#FF6B00',
          hover: '#E56000',
          light: '#FFF1E5',
        },
        focusPurple: {
          DEFAULT: '#A88CFF',
          light: '#ECE6FF',
          text: '#6A49D8',
        },
        darkCard: '#15191A',
      },
      fontFamily: {
        heading: ['Outfit', 'sans-serif'],
        body: ['Plus Jakarta Sans', 'sans-serif'],
      },
      borderRadius: {
        '3xl': '1.75rem',
        '4xl': '2.25rem',
      },
    },
  },
  plugins: [],
};
