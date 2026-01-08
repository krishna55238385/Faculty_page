/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: "class",
    theme: {
        extend: {
            colors: {
                primary: "#3777FF", // Bambinos Blue - Primary CTAs, active states, key highlights
                secondary: "#FEE155", // Yes Yellow - Status indicators, subtle highlights
                background: "#FFFFFF", // White dominates UI
                surface: "#FAFAFA", // Very subtle neutral
                surfaceHighlight: "#F4F4F5",
                text: "#1E293B",
                muted: "#64748B",
                border: "#E2E8F0",
                // Brand accents - Minimal usage
                accents: {
                    pink: '#FFB5C2', // Baby Pink
                    orange: '#FFBE86',
                    skin: '#FFEACE', // Skinny Skin
                },
                // Mappings for old 'pastel' usage to new system
                pastel: {
                    blue: '#EBF3FF', // Very light tint of Bambinos Blue
                    blueText: '#3777FF',
                    rose: '#FFB5C2', // Using Baby Pink for rose slot
                    roseText: '#CE3C59', // Darker pink for text on pink bg
                    amber: '#FFF8D6', // Lighter tint of Yes Yellow
                    amberText: '#B45309',
                    gray: '#F8FAFC',
                    grayText: '#475569',
                }
            },
            fontFamily: {
                // Updated typography system
                sans: ["'Montserrat'", "sans-serif"], // Body & UI Text
                heading: ["'Visia Pro'", "sans-serif"], // Headings (Simulated fallback if custom font not loaded)
            },
            borderRadius: {
                'xl': '0.75rem',
                '2xl': '1rem',
                '3xl': '1.5rem',
            },
            boxShadow: {
                'soft': '0 2px 10px rgba(0, 0, 0, 0.03)',
                'card': '0 1px 3px rgba(0, 0, 0, 0.05), 0 1px 2px rgba(0, 0, 0, 0.1)',
                'card-hover': '0 10px 15px -3px rgba(0, 0, 0, 0.05), 0 4px 6px -2px rgba(0, 0, 0, 0.025)',
            }
        }
    },
    plugins: [],
}
