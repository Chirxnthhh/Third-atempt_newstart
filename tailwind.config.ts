import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      boxShadow: { neon: '0 0 0 1px rgba(93,121,255,.4), 0 0 40px rgba(74,130,255,.2)' }
    }
  },
  plugins: []
} satisfies Config;
