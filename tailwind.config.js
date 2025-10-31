/** @type {import('tailwindcss').Config} */
module.exports = {
    // NOTE: Update this to include the paths to all files that contain Nativewind classes.
    content: ["./app/**/*.{js,jsx,ts,tsx}"],
    presets: [require("nativewind/preset")],
    theme: {
        extend: {
            fontFamily: {
                Outfit_Black: ['Outfit-Black'],
                Outfit_Bold: ['Outfit-Bold'],
                Outfit_ExtraBold: ['Outfit-ExtraBold'],
                Outfit_ExtraLight: ['Outfit-ExtraLight'],
                Outfit_Light: ['Outfit-Light'],
                Outfit_Medium: ['Outfit-Medium'],
                Outfit_Regular: ['Outfit-Regular'],
                Outfit_SemiBold: ['Outfit-SemiBold'],
                Outfit_Thin: ['Outfit-Thin'],
            },
            colors: {
                primary: 'blue'
            }
        },
    },
    plugins: [],
}