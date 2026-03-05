/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./components/**/*.{js,vue,ts}",
        "./layouts/**/*.vue",
        "./pages/**/*.vue",
        "./plugins/**/*.{js,ts}",
        "./app.vue",
        "./error.vue",
    ],
    theme: {
        extend: {
            colors: {
                'visitor': '#FF993B',
                'inactive': '#A5A5A5',
                'chocolate': '#24110A',
                'h-orange': '#D4712F',
                'menu': '#EFEFEF',
                'braun': '#61524C',
                'backoffice-admin': '#060922',
                'active-menu-admin': '#242742',
                'active-menu-constructor': '#be6427',
                'active-menu-collector': '#816d65',
                'active-menu-visitor': '#ff881a',
                'grei': '#3F4254',
                'web-back' : '#F8F2EF',
            },
            animation: {
                slideIn: '1.25s ease-out slideIn',
                slideInTop: '1.25s ease-out slideInTop',
                slideInSlow: '1.50s ease-out slideIn',
                slideInRev: '1.25s ease-out slideInRev',
                slideInMoreDelay: '1.50s ease-out slideIn',
                slideInMoreMoreDelay: '1.75s ease-out slideIn',
                slideInRevMoreDelay: '1.50s ease-out slideInRev',
                slideInRevMoreMoreDelay: '1.75s ease-out slideInRev',
                slideInRevMorePlusDelay: '2s ease-out slideInRev',
                slideInRevMoreMorePlusDelay: '2.25s ease-out slideInRev',
            },
            keyframes: {
                slideIn: {
                   '0%': { transform: 'translateX(-100%)', opacity: 0 },
                    '50%': { transform: 'translateX(-100%)', opacity: 0 },
                   '100%': { transform: 'translateX(0%)', opacity: 1 }
                },
                slideInTop: {
                    '0%': { transform: 'translateY(-100%)', opacity: 0 },
                    '50%': { transform: 'translateY(-100%)', opacity: 0 },
                    '100%': { transform: 'translateY(0%)', opacity: 1 }
                },
                slideInRev: {
                    '0%': {  transform: 'translateX(100%)', opacity: 0 },
                    '50%': { transform: 'translateX(100%)', opacity: 0 },
                    '100%': { transform: 'translateX(0%)', opacity: 1 }
                },
            }
        },
            fontFamily: {
                regular: ["DM Sans"],
                italic: ["NewsReader"]
            },
            fontSize: {
                '0.5lg': ['22px', '24px'],
                '0.5xlg': ['22px', '28px'],
                '0.5xl': ['24px', '28px'],
                '1.5xl': ['1.5rem', '30px'],
                '2.5xl': ['1.75rem', '32px'],
                '9xlb': ['5.25rem', '3rem'],
            }
    },
    plugins: [],
}