/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        deep: '#0a1d33',
        deep2: '#0f2a47',
        navy: '#17385f',
        navy2: '#22497a',
        navy3: '#2e5b93',
        mist: '#b9c6d4',
        ivory: '#f7f2e8',
        ivory2: '#efe7d4',
        sand: '#e4d7ba',
        sand2: '#d0bf97',
        sand3: '#b1a183',
        terra: '#bc6a41',
        terra2: '#d3915f',
        'terra-soft': '#f0ddc9',
        body: '#45402f',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body: ['Onest', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        terra: '0 10px 28px -14px rgba(188,106,65,.55)',
        'terra-lg': '0 22px 50px -22px rgba(188,106,65,.4)',
        navy: '0 10px 28px -14px rgba(10,29,51,.4)',
        card: '0 30px 70px -34px rgba(10,29,51,.28)',
        chip: '0 4px 14px -6px rgba(10,29,51,.12)',
      },
      keyframes: {
        floaty: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        waveDrift: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        kenburns: {
          '0%': { transform: 'scale(1.02) translate(0,0)' },
          '100%': { transform: 'scale(1.14) translate(-1.4%,-1.2%)' },
        },
        scrollLine: {
          '0%': { transform: 'scaleY(0)', transformOrigin: 'top' },
          '45%': { transform: 'scaleY(1)', transformOrigin: 'top' },
          '55%': { transform: 'scaleY(1)', transformOrigin: 'bottom' },
          '100%': { transform: 'scaleY(0)', transformOrigin: 'bottom' },
        },
        shimmer: {
          '0%': { transform: 'translateX(-160%) skewX(-18deg)' },
          '60%,100%': { transform: 'translateX(260%) skewX(-18deg)' },
        },
        sway: {
          '0%,100%': { transform: 'rotate(-2.4deg)' },
          '50%': { transform: 'rotate(2.4deg)' },
        },
        ripple: {
          '0%': { transform: 'scale(0.6)', opacity: '0.55' },
          '100%': { transform: 'scale(2.2)', opacity: '0' },
        },
        pulse: {
          '0%,100%': { opacity: '1' },
          '50%': { opacity: '0.4' },
        },
        waveGlide: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-25%)' },
        },
      },
      animation: {
        floaty: 'floaty 6s ease-in-out infinite',
        kenburns: 'kenburns 20s ease-out infinite alternate',
        'scroll-line': 'scrollLine 2s ease infinite',
        shimmer: 'shimmer 5s ease-in-out infinite',
        sway: 'sway 8s ease-in-out infinite',
        ripple: 'ripple 2.4s ease-out infinite',
        pulse: 'pulse 2.2s ease-in-out infinite',
        'wave-drift': 'waveDrift 16s linear infinite',
        'wave-glide': 'waveGlide 22s linear infinite',
      },
    },
  },
  plugins: [],
};
