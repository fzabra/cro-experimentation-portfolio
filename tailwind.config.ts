import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './experiments/**/*.js',
    './public/experiments/**/*.js'
  ],
  safelist: [
    'text-yellow-900',
    'px-2',
    'py-1',
    'rounded',
    'bg-red-200',
    'shadow-lg'
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eff6ff',
          500: '#2563eb',
          600: '#1d4ed8'
        }
      }
    }
  },
  plugins: []
};

export default config;
