/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        luxury: {
          bg: "#070708",       // Pure elegant dark
          card: "#121214",     // Slightly lighter charcoal for containers
          cardHover: "#18181c",
          gold: {
            light: "#F5E5C9",  // Subtle light champagne gold
            DEFAULT: "#D4AF37", // Elegant metallic gold
            dark: "#AA7C11",   // Deep bronze gold
          },
          border: "rgba(212, 175, 55, 0.15)", // Premium gold border line
          borderHover: "rgba(212, 175, 55, 0.4)",
        }
      },
      fontFamily: {
        serif: ["Cinzel", "Playfair Display", "Georgia", "serif"],
        sans: ["Montserrat", "Inter", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        'gold-glow': "radial-gradient(circle, rgba(212,175,55,0.15) 0%, rgba(7,7,8,0) 70%)",
        'luxury-gradient': "linear-gradient(135deg, #121214 0%, #070708 100%)",
      },
      boxShadow: {
        'gold': '0 0 15px rgba(212, 175, 55, 0.1)',
        'gold-lg': '0 0 25px rgba(212, 175, 55, 0.2)',
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        }
      }
    },
  },
  plugins: [],
}
