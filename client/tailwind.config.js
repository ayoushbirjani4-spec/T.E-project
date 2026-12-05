/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#F3EFE6',
        paper: '#FAF8F2',
        sand: '#E4DEC9',
        kraft: {
          DEFAULT: '#7A4A28',
          light: '#9B653E',
          dark: '#5C351A',
        },
        forest: {
          DEFAULT: '#2A7B44',
          light: '#369354',
          dark: '#1F5E34',
        },
        sprout: {
          DEFAULT: '#75B843',
          light: '#93CD66',
          dark: '#5C9831',
        },
        pine: {
          DEFAULT: '#1F4E30',
          muted: '#3D6249',
        },
      },
      fontFamily: {
        serif: ['Fraunces', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        arabic: ['"Noto Sans Arabic"', 'Tahoma', 'sans-serif'],
      },
      boxShadow: {
        paper: '0 8px 28px -10px rgba(31, 78, 48, 0.12), 0 2px 6px rgba(122, 74, 40, 0.06)',
        card: '0 12px 32px -14px rgba(31, 78, 48, 0.16)',
      },
    },
  },
  plugins: [],
};
