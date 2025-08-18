import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // MULAI KODE TAMBAHAN DARI SINI
      colors: {
        'base-navy': '#00033D',
        'base-purple': '#0600AB',
        'accent-blue': '#0033FF',
        'accent-purple': '#977DFF',
        'accent-pink': '#FFCFF2',
      },
      fontFamily: {
        // Anda bisa memilih font lain dari next/font nanti
        sans: ['var(--font-rajdhani)', 'sans-serif'], 
      },
      // SELESAI KODE TAMBAHAN
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':
          'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
}
export default config