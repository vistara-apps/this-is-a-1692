/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg': 'hsl(220 20% 15%)',
        'accent': 'hsl(30 95% 55%)',
        'primary': 'hsl(240 85% 50%)',
        'surface': 'hsl(220 20% 20%)',
      },
      borderRadius: {
        'lg': '12px',
        'md': '8px',
        'sm': '4px',
      },
      spacing: {
        'lg': '16px',
        'md': '8px',
        'sm': '4px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(220, 20%, 10%, 0.2)',
      },
    },
  },
  plugins: [],
}