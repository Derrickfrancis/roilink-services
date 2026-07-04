/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // "Lead green" brand ramp — the primary color family for RoiLink.
        lead: {
          50: '#EAF6F0',
          100: '#CFEBDD',
          200: '#A6D8C0',
          300: '#74BE9C',
          400: '#45A47B',
          500: '#2C7F5B',
          600: '#1D5F44', // primary "lead green"
          700: '#164A34',
          800: '#0F3624',
          900: '#0A2418',
          950: '#061710',
        },
        // Bright mint-green accent for highlights, stats, and dark-mode CTAs.
        spring: {
          400: '#3ED9A0',
          500: '#22B888',
        },
        // Dark-mode surface roles (a green-tinted near-black, not neutral gray).
        ink: {
          DEFAULT: '#0B1712',
          surface: '#122A20',
          border: '#1E3A2C',
          text: '#EAF3EE',
          muted: '#8FA69A',
        },
        // Light-mode surface roles (a warm, faintly green-tinted off-white).
        paper: {
          DEFAULT: '#F7F6F1',
          surface: '#FFFFFF',
          border: '#E4E2D8',
          text: '#14201A',
          muted: '#5B665F',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}
