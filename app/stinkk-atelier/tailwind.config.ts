module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./styles/**/*.{css}",
  ],
  theme: {
    extend: {
      colors: {
        primaryBackground: '#090909',
        secondaryBackground: '#111111',
        card: '#171717',
        border: '#252525',
        primaryText: '#F5F5F3',
        secondaryText: '#A0A0A0',
        mutedText: '#6D6D6D',
        accent: '#ECEAE6',
      },
      fontFamily: {
        serif: ['Canela', 'Cormorant Garamond', 'serif'],
        sans: ['Neue Montreal', 'Satoshi', 'Inter', 'sans-serif'],
      },
      spacing: {
        'large': '4rem',
        'extra-large': '8rem',
      },
      screens: {
        'xs': '480px',
        'sm': '640px',
        'md': '768px',
        'lg': '1024px',
        'xl': '1280px',
        '2xl': '1536px',
      },
    },
  },
  plugins: [],
};