/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
    "*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        brand: {
          'ink':       '#050B1C',
          'navy-deep': '#081226',
          'navy':      '#17307A',
          'blue':      '#2B5FD9',
          'sky':       '#4A9DE8',
          'sky-light': '#9AD2F7',
          'dot':       '#0D2B6B',
        },
        surface: {
          white:  '#FFFFFF',
          off:    '#F6F8FC',
          muted:  '#EDF2F9',
        },
      },
      fontFamily: {
        heading: ['Plus Jakarta Sans', 'sans-serif'],
        body:    ['Inter', 'sans-serif'],
        sans:    ['Inter', 'sans-serif'],
        mono:    ['var(--font-geist-mono)', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      fontSize: {
        'display':    ['4.5rem',  { lineHeight: '1.05', fontWeight: '700', letterSpacing: '-0.03em' }],
        'headline':   ['3rem',    { lineHeight: '1.1',  fontWeight: '700', letterSpacing: '-0.025em' }],
        'title':      ['2rem',    { lineHeight: '1.2',  fontWeight: '600', letterSpacing: '-0.02em' }],
        'subtitle':   ['1.375rem',{ lineHeight: '1.4',  fontWeight: '500' }],
        'label-caps': ['0.75rem', { lineHeight: '1',    fontWeight: '600', letterSpacing: '0.15em' }],
      },
      borderRadius: {
        'card':   '14px',
        'button': '10px',
        'pill':   '9999px',
        lg: "var(--radius)",
        md: "calc(var(--radius) - 0.25rem)",
        sm: "calc(var(--radius) - 0.5rem)",
      },
      boxShadow: {
        'brand-sm': '0 1px 2px 0 rgba(8,18,38,0.05), 0 2px 8px -2px rgba(8,18,38,0.05)',
        'brand-md': '0 8px 24px -6px rgba(8,18,38,0.14), 0 2px 8px -2px rgba(8,18,38,0.06)',
        'brand-lg': '0 24px 56px -16px rgba(8,18,38,0.28), 0 8px 20px -6px rgba(23,48,122,0.16)',
        'brand-xl': '0 40px 90px -20px rgba(8,18,38,0.45)',
        'glow': '0 0 0 1px rgba(74,157,232,0.22), 0 12px 40px -10px rgba(74,157,232,0.4)',
      },
      backgroundImage: {
        'brand-gradient':      'linear-gradient(135deg, #081226 0%, #17307A 58%, #2B5FD9 100%)',
        'sky-gradient':        'linear-gradient(135deg, #2B5FD9 0%, #4A9DE8 100%)',
        'hero-gradient':       'radial-gradient(ellipse 85% 75% at 84% 4%, rgba(74,157,232,0.28), transparent 62%), radial-gradient(ellipse 60% 60% at 4% 100%, rgba(43,95,217,0.24), transparent 66%), linear-gradient(160deg, #060D20 0%, #0A1838 50%, #10275C 100%)',
        'subtle-gradient':     'linear-gradient(180deg, #F6F8FC 0%, #FFFFFF 100%)',
        'ink-gradient':        'linear-gradient(180deg, #050B1C 0%, #0A1736 100%)',
      },
      keyframes: {
        "accordion-down": {
          from: { height: 0 },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: 0 },
        },
        "gradient-shimmer": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        "cursor-blink": {
          "0%, 100%": { opacity: 1 },
          "50%": { opacity: 0 },
        },
        "glow-pulse": {
          "0%, 100%": { boxShadow: "0 0 20px rgba(74,157,232,0.12)" },
          "50%": { boxShadow: "0 0 40px rgba(74,157,232,0.3)" },
        },
        "fade-in-up": {
          "0%": { opacity: 0, transform: "translateY(24px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
        "bounce-subtle": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(8px)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "gradient-shimmer": "gradient-shimmer 4s ease-in-out infinite",
        "cursor-blink": "cursor-blink 0.6s step-end infinite",
        "glow-pulse": "glow-pulse 3s ease-in-out infinite",
        "fade-in-up": "fade-in-up 0.9s cubic-bezier(0.22, 1, 0.36, 1) forwards",
        "bounce-subtle": "bounce-subtle 2.5s ease-in-out infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate"), require("@tailwindcss/typography")],
};
