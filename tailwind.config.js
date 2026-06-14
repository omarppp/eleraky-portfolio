/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'brand-dark':               '#101014',
        'brand-gray':               '#28282C',
        'brand-light-gray':         '#FAFAFA',
        'brand-lighter-gray':       '#E9ECF2',
        'text-primary':             '#101014',
        'text-secondary':           '#3D3D47',
        'text-inverse':             '#FFFFFF',
        'text-inverse-secondary':   '#D0D1DB',
        'border-default':           '#DBDAD9',
      },
      fontFamily: {
        arabic: ['"Noto Sans Arabic"', 'sans-serif'],
      },
      borderRadius: {
        project: '16px',
      },
    },
  },
  plugins: [],
}
