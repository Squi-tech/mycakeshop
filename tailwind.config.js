/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#FFF8F0",
        "cream-dark": "#FBEADA",
        cocoa: "#3D1F1A",
        "cocoa-light": "#6B4339",
        "cocoa-deep": "#2A1310",
        raspberry: "#D4598A",
        "raspberry-dark": "#B13D6C",
        "raspberry-light": "#F2A9C4",
        caramel: "#F4A261",
        "caramel-dark": "#DD8A45",
        gold: "#E8B339",
        "gold-light": "#F6D87A",
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        body: ["Plus Jakarta Sans", "sans-serif"],
      },
      boxShadow: {
        cake: "0 20px 40px -15px rgba(61, 31, 26, 0.35)",
        soft: "0 8px 24px -8px rgba(61, 31, 26, 0.18)",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-slow": "float 9s ease-in-out infinite",
        "spin-slow": "spin 14s linear infinite",
        drip: "drip 3.5s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-18px) rotate(3deg)" },
        },
        drip: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(6px)" },
        },
      },
    },
  },
  plugins: [],
};
