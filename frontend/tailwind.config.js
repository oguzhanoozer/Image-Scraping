/** @type {import('tailwindcss').Config} */
export default {
    content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
    darkMode: "class",
    theme: {
        extend: {
            colors: {
                // Atlas — visual collector, warm gallery dark
                // Background + surfaces
                "surface": "#100e0c",
                "background": "#100e0c",
                "surface-dim": "#0a0907",
                "surface-bright": "#1c1814",
                "surface-container": "#1a1612",
                "surface-container-low": "#161310",
                "surface-container-lowest": "#0a0907",
                "surface-container-high": "#1f1a16",
                "surface-container-highest": "#26201b",
                "surface-tint": "#fbbf24",
                "surface-variant": "#26201b",
                "inverse-surface": "#f4ede1",
                "inverse-on-surface": "#1a1612",

                // Text
                "on-surface": "#f4ede1",
                "on-background": "#f4ede1",
                "on-surface-variant": "#c9bfae",
                "outline": "#8a7f6c",
                "outline-variant": "#3a342d",

                // Brand — honey amber
                "primary": "#fbbf24",
                "on-primary": "#1a1208",
                "primary-container": "#3a2a08",
                "on-primary-container": "#fde68a",
                "primary-fixed": "#fde68a",
                "primary-fixed-dim": "#fbbf24",
                "on-primary-fixed": "#1a1208",
                "on-primary-fixed-variant": "#3a2a08",
                "inverse-primary": "#a16207",

                // Secondary — rose
                "secondary": "#fb7185",
                "on-secondary": "#1a0808",
                "secondary-container": "#3a0c12",
                "on-secondary-container": "#ffe4e6",
                "secondary-fixed": "#ffe4e6",
                "secondary-fixed-dim": "#fb7185",
                "on-secondary-fixed": "#1a0808",
                "on-secondary-fixed-variant": "#3a0c12",

                // Tertiary — sage/emerald
                "tertiary": "#86efac",
                "on-tertiary": "#06200d",
                "tertiary-container": "#0a3416",
                "on-tertiary-container": "#bbf7d0",
                "tertiary-fixed": "#bbf7d0",
                "tertiary-fixed-dim": "#86efac",
                "on-tertiary-fixed": "#06200d",
                "on-tertiary-fixed-variant": "#0a3416",

                // Error
                "error": "#fda4af",
                "on-error": "#3a0c12",
                "error-container": "#3a0c12",
                "on-error-container": "#ffe4e6",
            },
            borderRadius: {
                "DEFAULT": "0.5rem",
                "lg": "0.75rem",
                "xl": "1rem",
                "2xl": "1.5rem",
                "full": "9999px"
            },
            fontFamily: {
                "display": ["Cormorant Garamond", "Georgia", "serif"],
                "headline": ["Manrope", "Inter Tight", "sans-serif"],
                "body": ["Inter Tight", "Inter", "sans-serif"],
                "label": ["Inter Tight", "Inter", "sans-serif"]
            },
            boxShadow: {
                "soft": "0 1px 2px rgba(0,0,0,0.4), 0 12px 32px -12px rgba(251, 191, 36, 0.15)",
                "lift": "0 24px 48px -16px rgba(251, 191, 36, 0.25)",
            }
        },
    },
    plugins: [],
}
