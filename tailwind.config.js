/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx,ts,tsx}', './src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        royal: '#1a1aaa',
        'royal-deep': '#0d0d7a',
        'royal-light': '#3333cc',
        olive: '#2d6a2d',
        'olive-light': '#4a994a',
        scarlet: '#cc2200',
        cream: '#f8f6f0',
        gold: '#c8a84b',
        'gold-light': '#e8c870',
        dark: '#0a0a1a',
        mid: '#2a2a4a',
        muted: '#8888aa',
      },
      fontFamily: {
        display: ['PlayfairDisplay_700Bold'],
        'display-italic': ['PlayfairDisplay_400Italic'],
        body: ['DMSans_400Regular'],
        'body-medium': ['DMSans_500Medium'],
        scripture: ['CrimsonPro_400Regular_Italic'],
      },
    },
  },
  plugins: [],
};
