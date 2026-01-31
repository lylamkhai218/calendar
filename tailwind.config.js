/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                navy: {
                    900: '#0a0e17', // Deep background
                    800: '#111827', // Card/Sidebar background
                    700: '#1f2937', // Hover state
                },
                office: {
                    primary: '#ff5f38', // Orange accent
                    secondary: '#3b82f6', // Blue accent
                    purple: '#8b5cf6',
                    pink: '#ec4899',
                    green: '#22c55e',
                }
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
            }
        },
    },
    plugins: [],
}
