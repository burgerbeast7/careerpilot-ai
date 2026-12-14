/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#000000',
        surface: {
          50: '#1a1a1a',
          100: '#141414',
          200: '#0f0f0f',
          300: '#0a0a0a',
          400: '#050505',
          DEFAULT: '#0a0a0a',
        },
        border: {
          subtle: 'rgba(255, 255, 255, 0.08)',
          strong: 'rgba(255, 255, 255, 0.16)',
          DEFAULT: 'rgba(255, 255, 255, 0.08)',
        },
        ai: {
          blue: '#0070F3',
          cyan: '#50E3C2',
          purple: '#7928CA',
          violet: '#8a3ffc',
        },
        ibm: {
          blue: '#0f62fe',
          purple: '#8a3ffc',
          cyan: '#00f0ff',
          dark: '#000000',
          card: 'rgba(15, 23, 42, 0.4)',
          border: 'rgba(255, 255, 255, 0.08)',
        },
        success: '#10b981',
        warning: '#f59e0b',
        danger: '#ef4444',
      },
      fontFamily: {
        sans: ['Geist', 'Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['Geist Mono', 'Fira Code', 'JetBrains Mono', 'monospace'],
      },
      borderRadius: {
        'vercel-sm': '8px',
        'vercel': '12px',
        'vercel-md': '14px',
        'vercel-lg': '16px',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'subtle-grid': 'linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px)',
      },
      boxShadow: {
        'subtle': '0 1px 2px 0 rgba(0, 0, 0, 0.8), 0 0 0 1px rgba(255, 255, 255, 0.08)',
        'elevated': '0 10px 30px -10px rgba(0, 0, 0, 0.8), 0 0 0 1px rgba(255, 255, 255, 0.12)',
        'ai-glow': '0 0 25px -5px rgba(0, 112, 243, 0.3)',
        'purple-glow': '0 0 25px -5px rgba(121, 40, 202, 0.3)',
      },
    },
  },
  plugins: [],
}
