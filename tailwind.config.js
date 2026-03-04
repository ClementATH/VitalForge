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
          bg: '#08080E',
          card: '#111119',
          elevated: '#1A1A26',
          glow: '#14142A',
          accent: '#00E5A0',
          accentBr: '#00FFB2',
          warn: '#FF6B35',
          danger: '#FF3366',
          purple: '#8B5CF6',
          blue: '#3B82F6',
          gold: '#F59E0B',
          cyan: '#06B6D4',
          pink: '#EC4899',
          text: '#EAEAF0',
          dim: '#8888A0',
          muted: '#55556A',
          border: '#222233',
        }
      },
      fontFamily: {
        display: ['Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        body: ['DM Sans', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'slide-up': 'slideUp 0.4s ease-out',
        'slide-down': 'slideDown 0.3s ease-out',
        'fade-in': 'fadeIn 0.3s ease-out',
        'scale-in': 'scaleIn 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        'bounce-in': 'bounceIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)',
        'ring-fill': 'ringFill 1.5s ease-out forwards',
        'shimmer-fast': 'shimmer 1s infinite',
        'glow-pulse': 'glowPulse 2s ease-in-out infinite',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '1' },
        },
        slideUp: {
          from: { transform: 'translateY(20px)', opacity: '0' },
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
          from: { transform: 'scale(0.9)', opacity: '0' },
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
          '0%, 100%': { boxShadow: '0 0 8px rgba(0, 229, 160, 0.2)' },
          '50%': { boxShadow: '0 0 24px rgba(0, 229, 160, 0.4), 0 0 48px rgba(0, 229, 160, 0.1)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-accent': 'linear-gradient(135deg, #00E5A0, #00FFB2)',
        'gradient-purple': 'linear-gradient(135deg, #8B5CF6, #a78bfa)',
        'gradient-gold': 'linear-gradient(135deg, #F59E0B, #FCD34D)',
        'gradient-warm': 'linear-gradient(135deg, #FF6B35, #FF3366)',
        'gradient-cool': 'linear-gradient(135deg, #3B82F6, #06B6D4)',
      },
    },
  },
  plugins: [],
}
