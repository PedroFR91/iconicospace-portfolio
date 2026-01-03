/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                bg: {
                    DEFAULT: '#0b0d10',
                    2: '#07080a',
                },
                surface: {
                    DEFAULT: '#141821',
                    2: '#1c2330',
                },
                border: '#2a3444',
                text: {
                    DEFAULT: '#f5f7fa',
                    muted: '#9aa4b2',
                },
                primary: {
                    DEFAULT: '#f7ad00',
                    hover: '#ffbe2e',
                    deep: '#d88a00',
                },
                silver: {
                    DEFAULT: '#c9d1d9',
                    2: '#aeb7c2',
                    deep: '#6e7681',
                },
            },
            fontFamily: {
                sans: ['Roboto', 'system-ui', '-apple-system', 'Segoe UI', 'Inter', 'Arial', 'sans-serif'],
            },
            borderRadius: {
                'lg': '18px',
                'xl': '26px',
            },
            boxShadow: {
                'soft': '0 10px 30px rgba(0,0,0,0.35)',
                'glow-primary': '0 0 38px rgba(247,173,0,0.22)',
                'glow-silver': '0 0 34px rgba(201,209,217,0.16)',
            },
            backgroundImage: {
                'hero-grad': `radial-gradient(1200px 600px at 20% 15%, rgba(247,173,0,0.18), transparent 60%),
                      radial-gradient(900px 500px at 85% 30%, rgba(201,209,217,0.14), transparent 55%),
                      linear-gradient(180deg, #07080a, #0b0d10)`,
            },
            animation: {
                'orbit-slow': 'orbit 45s linear infinite',
                'orbit-medium': 'orbit 35s linear infinite reverse',
                'orbit-fast': 'orbit 25s linear infinite',
                'float': 'float 6s ease-in-out infinite',
                'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
            },
            keyframes: {
                orbit: {
                    '0%': { transform: 'rotate(0deg)' },
                    '100%': { transform: 'rotate(360deg)' },
                },
                float: {
                    '0%, 100%': { transform: 'translateY(0px)' },
                    '50%': { transform: 'translateY(-20px)' },
                },
                pulseGlow: {
                    '0%, 100%': { opacity: '0.5', transform: 'scale(1)' },
                    '50%': { opacity: '1', transform: 'scale(1.05)' },
                },
            },
        },
    },
    plugins: [],
}
