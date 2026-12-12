import type { Config } from 'tailwindcss';
const config: Config = { content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'], theme: { extend: { colors: { ink: '#0F172A', canvas: '#F8FAFC', brand: '#4F46E5' }, boxShadow: { soft: '0 8px 30px rgba(15, 23, 42, 0.05)' } } }, plugins: [] };
export default config;
