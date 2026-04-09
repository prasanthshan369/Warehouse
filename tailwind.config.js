/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./App.{js,jsx,ts,tsx}",
    "./app/**/*.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      fontFamily: {
        inter: ["Inter_400Regular"],
        "inter-medium": ["Inter_500Medium"],
        "inter-semibold": ["Inter_600SemiBold"],
        "inter-bold": ["Inter_700Bold"],
        "inter-extrabold": ["Inter_800ExtraBold"],
        heading: ["Inter_700Bold"],
        sans: ["Inter_400Regular"],
      },
      colors: {
        primary: "var(--color-primary)",
        secondary: "var(--color-secondary)",
        accent: "var(--color-accent)",
        background: "var(--color-background)",
        card: "var(--color-card)",
        text: "var(--color-text)",
        border: "var(--color-border)",
        "wh-purple": "var(--warehouse-purple)",
        "wh-purple-dark": "var(--warehouse-purple-dark)",
        "wh-red": "var(--warehouse-red)",
        "wh-red-dark": "var(--warehouse-red-dark)",
        "wh-green": "var(--warehouse-green)",
        "wh-tab-bg": "var(--warehouse-tab-bg)",
      },
    },
  },
  plugins: [],
}