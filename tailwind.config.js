/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        bg: '#111921',
        'bg-2': '#18222e',
        panel: '#1A2533',
        ultra: '#213265',
        line: '#2A3646',
        blue: '#068FBE',
        'blue-bright': '#3FB4DE',
        cyan: '#47C3D3',
        gold: '#FDBE5D',
        'gold-deep': '#E0972F',
        green: '#7FBC42',
        red: '#E92A32',
        text: '#EAF1F6',
        muted: '#ADAFB2'
      },
      boxShadow: {
        glow: '0 18px 50px -18px rgba(0,0,0,.7)'
      },
      fontFamily: {
        sans: ['Open Sans', 'sans-serif'],
        display: ['Montserrat', 'sans-serif']
      }
    }
  },
  plugins: []
};
