import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        sage: {
          DEFAULT: "#C8DFC9",
          50: "#EAF3EB",
        },
        charcoal: "#332E27",
        taupe: "#6C6158",
        cream: "#FAF8F5",
      },
      fontFamily: {
        heading: ["var(--font-varela-round)", "system-ui", "sans-serif"],
        body: ["var(--font-nunito-sans)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.5rem",
      },
      boxShadow: {
        soft: "0 4px 20px -8px rgba(51, 46, 39, 0.15)",
      },
    },
  },
  plugins: [],
};

export default config;
