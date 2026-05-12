tailwind.config = {
  theme: {
    extend: {
      colors: {
        sage: {
          50:  '#f5f5f5',  // light gray
          100: '#f0f0f0',
          200: '#e0e0e0',
          300: '#cccccc',
          400: '#999999',
          500: '#7a7a7a',  // medium gray
          600: '#666666',
          700: '#4a4a4a',  // dark gray
          800: '#333333',
          900: '#1a1a1a',
        },
        gold: {
          100: '#f4f4f4',
          200: '#e8e8e8',
          300: '#d4d4d4',
          400: '#a3a3a3',
          500: '#8b4513',  // saddle brown
          600: '#6d3710',
          700: '#5a2e0e',
        }
      },
      fontFamily: {
        display: ['Cormorant Garamond', 'serif'],
        body: ['DM Sans', 'sans-serif'],
      }
    }
  }
};
