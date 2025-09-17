/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(210, 36%, 96%)',
        accent: 'hsl(160, 70%, 45%)',
        danger: 'hsl(0, 60%, 50%)',
        primary: 'hsl(210, 80%, 50%)',
        success: 'hsl(130, 50%, 40%)',
        surface: 'hsl(0, 0%, 100%)',
        warning: 'hsl(30, 70%, 50%)',
        'text-primary': 'hsl(210, 40%, 15%)',
        'text-secondary': 'hsl(210, 30%, 35%)',
      },
      borderRadius: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '16px',
      },
      boxShadow: {
        'sm': '0 1px 2px 0 hsl(0,0%,0%,0.05)',
        'md': '0 4px 6px -1px hsl(0,0%,0%,0.1), 0 2px 4px -2px hsl(0,0%,0%,0.1)',
        'lg': '0 10px 15px -3px hsl(0,0%,0%,0.1), 0 4px 6px -4px hsl(0,0%,0%,0.1)',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '16px',
        'xl': '24px',
      },
      animation: {
        'pulse-slow': 'pulse 2s cubic-bezier(0.22,1,0.36,1) infinite',
      },
    },
  },
  plugins: [],
}