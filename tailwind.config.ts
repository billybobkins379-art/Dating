import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      boxShadow: {
        lift: "0 20px 50px rgba(16, 24, 40, 0.18)",
        glow: "0 0 0 1px rgba(255, 255, 255, 0.18), 0 18px 45px rgba(124, 58, 237, 0.34)"
      },
      animation: {
        marquee: "marquee 36s linear infinite",
        floaty: "floaty 5s ease-in-out infinite",
        shimmer: "shimmer 2.8s linear infinite",
        enter: "enter 520ms cubic-bezier(0.22, 1, 0.36, 1) both",
        pop: "pop 220ms cubic-bezier(0.2, 1.3, 0.35, 1) both"
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" }
        },
        floaty: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" }
        },
        shimmer: {
          "0%": { transform: "translateX(-140%)" },
          "100%": { transform: "translateX(140%)" }
        },
        enter: {
          "0%": { opacity: "0", transform: "translateY(18px) scale(0.98)" },
          "100%": { opacity: "1", transform: "translateY(0) scale(1)" }
        },
        pop: {
          "0%": { transform: "scale(0.92)" },
          "100%": { transform: "scale(1)" }
        }
      }
    }
  },
  plugins: []
};

export default config;
