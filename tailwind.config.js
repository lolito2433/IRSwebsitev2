/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'irs-green': '#2D5A27',
                'irs-green-light': '#e9f0e8',
                'irs-border': '#F3F4F6',
                'irs-gray': '#F9FAFB',
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                serif: ['Lora', 'serif'],
            },
            backgroundImage: {
                'blueprint': "linear-gradient(to right, rgba(45, 90, 39, 0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(45, 90, 39, 0.03) 1px, transparent 1px)",
            },
            backgroundSize: {
                'blueprint': '40px 40px',
            }
        },
    },
    plugins: [],
}
