/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        border: 'var(--color-border)', // subtle warm gray
        input: 'var(--color-input)', // warm off-white
        ring: 'var(--color-ring)', // energetic coral orange
        background: 'var(--color-background)', // warm off-white
        foreground: 'var(--color-foreground)', // near-black
        primary: {
          DEFAULT: 'var(--color-primary)', // deep forest green
          foreground: 'var(--color-primary-foreground)', // warm off-white
        },
        secondary: {
          DEFAULT: 'var(--color-secondary)', // warm saddle brown
          foreground: 'var(--color-secondary-foreground)', // warm off-white
        },
        destructive: {
          DEFAULT: 'var(--color-destructive)', // deep red
          foreground: 'var(--color-destructive-foreground)', // warm off-white
        },
        muted: {
          DEFAULT: 'var(--color-muted)', // subtle warm gray
          foreground: 'var(--color-muted-foreground)', // medium gray
        },
        accent: {
          DEFAULT: 'var(--color-accent)', // energetic coral orange
          foreground: 'var(--color-accent-foreground)', // near-black
        },
        popover: {
          DEFAULT: 'var(--color-popover)', // warm off-white
          foreground: 'var(--color-popover-foreground)', // near-black
        },
        card: {
          DEFAULT: 'var(--color-card)', // warm off-white
          foreground: 'var(--color-card-foreground)', // near-black
        },
        success: {
          DEFAULT: 'var(--color-success)', // standard success green
          foreground: 'var(--color-success-foreground)', // warm off-white
        },
        warning: {
          DEFAULT: 'var(--color-warning)', // amber orange
          foreground: 'var(--color-warning-foreground)', // near-black
        },
        error: {
          DEFAULT: 'var(--color-error)', // deep red
          foreground: 'var(--color-error-foreground)', // warm off-white
        },
      },
      fontFamily: {
        'heading': ['Inter', 'sans-serif'],
        'body': ['Source Sans Pro', 'sans-serif'],
        'caption': ['Nunito Sans', 'sans-serif'],
        'mono': ['JetBrains Mono', 'monospace'],
      },
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1rem' }], // 12px
        'sm': ['0.875rem', { lineHeight: '1.25rem' }], // 14px
        'base': ['1rem', { lineHeight: '1.5rem' }], // 16px
        'lg': ['1.125rem', { lineHeight: '1.75rem' }], // 18px
        'xl': ['1.25rem', { lineHeight: '1.75rem' }], // 20px
        '2xl': ['1.5rem', { lineHeight: '2rem' }], // 24px
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }], // 30px
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }], // 36px
      },
      spacing: {
        '18': '4.5rem', // 72px
        '88': '22rem', // 352px
      },
      borderRadius: {
        'lg': '0.5rem', // 8px
        'md': '0.375rem', // 6px
        'sm': '0.25rem', // 4px
      },
      boxShadow: {
        'card': 'var(--shadow-card)',
        'modal': 'var(--shadow-modal)',
        'floating': 'var(--shadow-floating)',
      },
      animation: {
        'fade-in': 'fadeIn 200ms cubic-bezier(0.4, 0.0, 0.2, 1)',
        'slide-up': 'slideUp 300ms cubic-bezier(0.4, 0.0, 0.2, 1)',
        'scale-in': 'scaleIn 200ms cubic-bezier(0.4, 0.0, 0.2, 1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
      zIndex: {
        'header': '100',
        'notification': '200',
        'navigation': '300',
        'floating': '400',
        'modal': '500',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('tailwindcss-animate'),
  ],
}