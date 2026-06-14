/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          dark: '#1a365d',
          main: '#2b6cb0',
          light: '#4299e1',
        },
        bg: '#f7fafc',
      },
      borderRadius: {
        card: '8px',
      },
    },
  },
  plugins: [],
};
