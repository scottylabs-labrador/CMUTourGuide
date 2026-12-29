const { palette, fonts, type } = require('./constants/theme');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./App.tsx", "./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        cmu: { red: palette.red },
        iron: palette.iron,
        steel: palette.steel,
        charcoal: palette.charcoal,
        mist: palette.mist,
        // Aliases used by screens not yet moved to components/ui
        card: palette.steel,
        border: palette.steel,
        muted: palette.iron,
        subtle: palette.iron,
        danger: '#dc3545',
      },
      fontFamily: {
        serif: [fonts.serifRegular],
        'serif-semi': [fonts.serifSemiBold],
        'serif-bold': [fonts.serifBold],
        sans: [fonts.sansRegular],
        'sans-semi': [fonts.sansSemiBold],
        'sans-bold': [fonts.sansBold],
      },
      fontSize: type,
    },
  },
  plugins: [],
}
