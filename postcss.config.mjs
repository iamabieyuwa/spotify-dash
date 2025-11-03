const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },

   theme: {
      extend: {
        fontFamily: {
          sora: ['Sora', 'sans-serif'],
          poppins: ['Poppins', 'sans-serif'],
          outfit: ['Outfit', 'sans-serif'],
          inter: ['Inter', 'sans-serif'],
          clash: ['"Clash Display"', 'sans-serif'],
          worksans: ['"Work Sans"', 'sans-serif'],
          // Default sans override (optional)
          sans: ['Sora', 'ui-sans-serif', 'system-ui'],
        },
      },
    },
};

export default config;