export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'primary-cream': '#FDFBF0',
                'primary-navy': '#1F3A44',
                'primary-gold': '#E9A844',
                'accent-teal': '#2D5A61',
            },
            fontFamily: {
                'outfit': ['Outfit', 'sans-serif'],
                'handwriting': ['Dancing Script', 'cursive'],
            },
        },
    },
    plugins: [],
}
