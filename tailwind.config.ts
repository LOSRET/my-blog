import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

/**
 * Retro pixel design tokens for the blog.
 * - NES.css (v2.3.0, https://github.com/nostalgic-css/NES.css) is used as the
 *   base component library (buttons/containers/inputs) — see Layout.astro.
 * - Fonts: "Press Start 2P" (headings) + "VT323" (body), loaded from Google Fonts.
 * - Icons: pixelarticons (MIT, https://github.com/halfmage/pixelarticons).
 * - Shadows use --pixel-shadow so they can flip with the theme (see base.css).
 */
export default {
  darkMode: "class",
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    // Keep the existing single breakpoint system (sm = 640px)
    screens: {
      sm: "640px",
    },

    extend: {
      colors: {
        pixel: {
          bg: "#F8F8F0",
          surface: "#FFFFFF",
          "surface-muted": "#E8E8E0",
          text: "#1B1B1B",
          "text-soft": "#4A4A4A",
          border: "#1B1B1B",
          "border-soft": "#A8A8A0",
          accent: "#C1121F",
          "accent-hover": "#A00D18",
          "accent-soft": "#E76E55",
          // dark palette
          "bg-dark": "#0F0F23",
          "surface-dark": "#1B1B2E",
          "surface-muted-dark": "#252545",
          "text-dark": "#E6E6FF",
          "text-soft-dark": "#A9A9D0",
          "border-dark": "#E6E6FF",
          "border-soft-dark": "#4A4A6E",
          "accent-dark": "#FFB000",
          "accent-hover-dark": "#FFD75E",
        },
      },

      boxShadow: {
        // hard stepped shadows; color follows the theme via --pixel-shadow
        pixel: "4px 4px 0 0 var(--pixel-shadow)",
        "pixel-sm": "2px 2px 0 0 var(--pixel-shadow)",
        "pixel-lg": "8px 8px 0 0 var(--pixel-shadow)",
        "pixel-inset": "inset 4px 4px 0 0 var(--pixel-shadow)",
        "pixel-inset-sm": "inset 2px 2px 0 0 var(--pixel-shadow)",
      },

      fontFamily: {
        "pixel-heading": ["'Press Start 2P'", "monospace"],
        "pixel-body": ["VT323", "monospace"],
      },

      animation: {
        "pixel-blink": "pixel-blink 1s steps(1) infinite",
        "pixel-jitter": "pixel-jitter 0.18s steps(2) infinite",
        "pixel-press": "pixel-press 0.12s steps(2) forwards",
        "pixel-slide-up": "pixel-slide-up 0.24s steps(3) both",
      },

      keyframes: {
        "pixel-blink": {
          "0%, 49%": { opacity: "1" },
          "50%, 100%": { opacity: "0" },
        },
        "pixel-jitter": {
          "0%": { transform: "translate(0, 0)" },
          "25%": { transform: "translate(-1px, 1px)" },
          "50%": { transform: "translate(1px, -1px)" },
          "75%": { transform: "translate(-1px, -1px)" },
          "100%": { transform: "translate(0, 0)" },
        },
        "pixel-press": {
          "0%": {
            transform: "translate(0, 0)",
            boxShadow: "4px 4px 0 0 var(--pixel-shadow)",
          },
          "100%": {
            transform: "translate(4px, 4px)",
            boxShadow: "0 0 0 0 var(--pixel-shadow)",
          },
        },
        "pixel-slide-up": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },

      typography: {
        DEFAULT: {
          css: {
            pre: {
              color: false,
            },
            code: {
              color: false,
            },
          },
        },
      },
    },
  },
  plugins: [typography],
} satisfies Config;
