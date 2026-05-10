/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#0f172a', /* slate-900 */
        surface: '#1e293b',    /* slate-800 */
        'surface-hover': '#334155', /* slate-700 */
        border: '#334155',     /* slate-700 */
        primary: {
          DEFAULT: '#6366f1',  /* indigo-500 */
          hover: '#818cf8',    /* indigo-400 */
        },
        accent: '#22d3ee',     /* cyan-400 */
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
