/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cyber: {
          window: '#1e1e1e',
          view: '#121212',
          surface: '#242424',
          header: '#2d2d2d',
          accent: '#ff0000',
          input: '#1a1a1a',
        },
      },
      borderRadius: {
        lib: '12px',
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(255, 0, 0, 0.45), 0 0 18px rgba(255, 0, 0, 0.35)',
        float: '0 8px 25px rgba(0, 0, 0, 0.45)',
      },
      backdropBlur: {
        hyper: '12px',
      },
      maxWidth: {
        chat: '900px',
      },
      keyframes: {
        caret: {
          '0%, 50%': { opacity: '1' },
          '50.01%, 100%': { opacity: '0' },
        },
      },
      animation: {
        caret: 'caret 0.9s step-end infinite',
      },
    },
  },
  plugins: [],
};
