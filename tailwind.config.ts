import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        "ink-black": "#000000",
        "ash-gray": "#999999",
        paper: "#ffffff",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "ui-sans-serif", "system-ui"],
      },
      fontSize: {
        display: ["40px", { lineHeight: "1.2", fontWeight: "100" }],
        subheading: ["20px", { lineHeight: "1.2", fontWeight: "600" }],
        "body-sm": ["18px", { lineHeight: "1.2", fontWeight: "400" }],
      },
      spacing: {
        9: "9px",
        135: "135px",
      },
      maxWidth: {
        page: "1200px",
      },
      borderRadius: {
        none: "0px",
      },
    },
  },
  plugins: [],
};

export default config;
