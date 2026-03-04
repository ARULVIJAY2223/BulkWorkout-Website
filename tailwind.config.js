/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'fitness-blue': '#11468F', // Approximate from screenshot
                'fitness-dark-blue': '#0A2647',
                'fitness-lime': '#B2F35F', // Bright lime/neon
                'fitness-text-gray': '#E0E0E0',
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'], // Standard modern font
            }
        },
    },
    plugins: [],
}
