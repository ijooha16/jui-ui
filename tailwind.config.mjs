/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{ts,tsx,mdx}", "./.storybook/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: { primary: "hsl(var(--pl-primary))" },
      borderRadius: { xl: "var(--pl-radius-xl)" },
    },
  },
  plugins: [],
};
