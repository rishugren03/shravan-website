import type { Config } from 'tailwindcss';
const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: { extend: { colors: { forest: '#183D35', ink: '#202925', cream: '#FAFAF7', sage: '#E8F0EB', mint: '#A8C9B5' }, boxShadow: { soft: '0 18px 60px rgba(24,61,53,.10)' } } },
  plugins: [],
};
export default config;
