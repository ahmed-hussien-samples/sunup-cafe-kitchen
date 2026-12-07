const c = (v) => `rgb(var(--${v}) / <alpha-value>)`;
/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: ["./index.html", "./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}", "./src/**/*.{ts,tsx}"],
  theme: {
    container: { center: true, padding: "1.25rem", screens: { "2xl": "1200px" } },
    extend: {
      colors: {
        background: c("background"), foreground: c("foreground"),
        card: c("card"), "card-foreground": c("foreground"),
        primary: c("primary"), "primary-foreground": c("primary-foreground"),
        secondary: c("secondary"), "secondary-foreground": c("secondary-foreground"),
        accent: c("accent"), "accent-foreground": c("accent-foreground"),
        muted: c("muted"), "muted-foreground": c("muted-foreground"),
        border: c("border"), ring: c("primary"),
      },
      borderRadius: { lg: "var(--radius)", md: "calc(var(--radius) - 2px)", sm: "calc(var(--radius) - 4px)" },
      fontFamily: { display: ["var(--font-display)"], sans: ["var(--font-body)"] },
    },
  },
  plugins: [],
};
