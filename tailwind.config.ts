import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        fjord: {
          950: '#070D16',
          900: '#0B1420',
          800: '#101B2B',
          700: '#172436',
          600: '#243447'
        },
        granite: {
          400: '#8B98A8',
          300: '#AAB5C2',
          100: '#EDEFF2'
        },
        sunset: {
          DEFAULT: '#E9573F',
          dim: '#B8432F'
        },
        gullhorisont: {
          DEFAULT: '#D4A24C'
        },
        electric: {
          DEFAULT: '#3ECF8E'
        }
      },
      fontFamily: {
        display: ['var(--font-fraunces)', 'serif'],
        body: ['var(--font-inter)', 'sans-serif'],
        mono: ['var(--font-jetbrains)', 'monospace']
      },
      backgroundImage: {
        'skerry-gradient': 'linear-gradient(180deg, #0B1420 0%, #070D16 100%)'
      }
    }
  },
  plugins: []
};

export default config;
