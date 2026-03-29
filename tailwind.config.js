/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        vf: {
          // ── Warm Charcoal Backgrounds (4 depth tiers) ──
          bg: '#0C0A09',
          surface1: '#1C1917',
          surface2: '#292524',
          surface3: '#44403C',
          card: '#1C1917',
          elevated: '#292524',

          // ── Primary Accent: Warm Amber/Gold ──
          accent: '#E8B86D',
          accentBr: '#F0C87D',
          accentMuted: '#D4A574',

          // ── Domain Accents ──
          workout: '#E07A5F',     // terracotta — energy, effort
          nutrition: '#81B29A',   // sage green — health, organic
          habits: '#7EB8C9',      // dusty teal — calm, mindfulness
          social: '#C9A0DC',      // lavender — community

          // ── Semantic Colors ──
          success: '#6ECB8B',
          warn: '#F0B060',
          danger: '#E07070',
          info: '#7EB8C9',

          // ── Supporting Colors ──
          gold: '#E8B86D',
          purple: '#C9A0DC',
          blue: '#7EB8C9',
          cyan: '#7EB8C9',
          pink: '#E07A5F',

          // ── Typography ──
          text: '#FAFAF9',
          secondary: '#D6D3D1',
          dim: '#A8A29E',
          muted: '#78716C',

          // ── Borders & Surfaces ──
          border: 'rgba(250, 250, 249, 0.08)',
          borderSubtle: 'rgba(250, 250, 249, 0.04)',
          glow: '#1C1917',

          // ── Set Logging (Gymverse warm gold) ──
          setDone: '#E8B86D',
          setDoneBg: 'rgba(232, 184, 109, 0.15)',
          setDoneBorder: 'rgba(232, 184, 109, 0.4)',

          // ── Mesh Gradient Tints ──
          meshAmber: 'rgba(232, 184, 109, 0.04)',
          meshTeal: 'rgba(126, 184, 201, 0.03)',
          meshRose: 'rgba(224, 122, 95, 0.03)',
        }
      },
      fontFamily: {
        display: ['Outfit', 'system-ui', 'sans-serif'],
        body: ['DM Sans', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'slide-up': 'slideUp 0.4s ease-out',
        'slide-down': 'slideDown 0.3s ease-out',
        'fade-in': 'fadeIn 0.3s ease-out',
        'scale-in': 'scaleIn 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        'bounce-in': 'bounceIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)',
        'ring-fill': 'ringFill 1.5s ease-out forwards',
        'shimmer-fast': 'shimmer 1.2s infinite',
        'glow-pulse': 'glowPulse 3s ease-in-out infinite',
        'float': 'float 4s ease-in-out infinite',
        'breathe': 'breathe 20s ease-in-out infinite',
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '1' },
        },
        slideUp: {
          from: { transform: 'translateY(16px)', opacity: '0' },
          to: { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          from: { transform: 'translateY(-10px)', opacity: '0' },
          to: { transform: 'translateY(0)', opacity: '1' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        scaleIn: {
          from: { transform: 'scale(0.92)', opacity: '0' },
          to: { transform: 'scale(1)', opacity: '1' },
        },
        bounceIn: {
          '0%': { transform: 'scale(0.3)', opacity: '0' },
          '50%': { transform: 'scale(1.05)' },
          '70%': { transform: 'scale(0.95)' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        ringFill: {
          from: { strokeDashoffset: '283' },
          to: { strokeDashoffset: 'var(--ring-offset)' },
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 8px rgba(232, 184, 109, 0.15)' },
          '50%': { boxShadow: '0 0 20px rgba(232, 184, 109, 0.3), 0 0 40px rgba(232, 184, 109, 0.08)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-5px)' },
        },
        shimmer: {
          from: { backgroundPosition: '200% 0' },
          to: { backgroundPosition: '-200% 0' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-accent': 'linear-gradient(135deg, #E8B86D, #F0C87D)',
        'gradient-workout': 'linear-gradient(135deg, #E07A5F, #E8967E)',
        'gradient-nutrition': 'linear-gradient(135deg, #81B29A, #9DC5B2)',
        'gradient-habits': 'linear-gradient(135deg, #7EB8C9, #9ACAD7)',
        'gradient-social': 'linear-gradient(135deg, #C9A0DC, #D6B8E6)',
        'gradient-warm': 'linear-gradient(135deg, #E07A5F, #E8B86D)',
        'gradient-cool': 'linear-gradient(135deg, #7EB8C9, #81B29A)',
      },
      borderRadius: {
        'card': '20px',
      },
    },
  },
  plugins: [],
}
