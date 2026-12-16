/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#0F172A', accent: '#F59E0B', 'on-accent': '#0F172A',
        'secondary-blue': '#2563EB', surface: '#FFFFFF', 'surface-secondary': '#F8FAFC',
        'surface-dark-elevated': '#1E293B', 'on-surface': '#0F172A',
        'on-surface-body': '#1E293B', 'on-surface-muted': '#64748B',
        'on-primary': '#FFFFFF', 'on-dark-muted': '#94A3B8', outline: '#E2E8F0',
        'outline-dark': '#1E293B', success: '#16A34A',
      },
      spacing: { xs: '4px', sm: '8px', md: '16px', lg: '24px', xl: '32px', '2xl': '48px', '3xl': '64px', 'section-y': '88px', 'section-y-mobile': '56px' },
      fontFamily: {
        display: ['Manrope', 'sans-serif'], headline: ['Manrope', 'sans-serif'],
        title: ['Manrope', 'sans-serif'], body: ['Manrope', 'sans-serif'],
        label: ['Manrope', 'sans-serif'], mono: ['Red Hat Mono', 'monospace'],
      },
      fontSize: {
        'display-xl': ['56px', { lineHeight: '1.1', letterSpacing: '-1.2px', fontWeight: '700' }],
        'display-xl-mobile': ['34px', { lineHeight: '1.2', letterSpacing: '-0.6px', fontWeight: '700' }],
        'display-lg': ['44px', { lineHeight: '1.14', letterSpacing: '-0.8px', fontWeight: '700' }],
        'display-lg-mobile': ['28px', { lineHeight: '1.2', letterSpacing: '-0.4px', fontWeight: '700' }],
        'headline-lg': ['36px', { lineHeight: '1.17', letterSpacing: '-0.6px', fontWeight: '700' }],
        'headline-lg-mobile': ['30px', { lineHeight: '1.2', letterSpacing: '-0.3px', fontWeight: '700' }],
        'headline-md': ['24px', { lineHeight: '1.33', fontWeight: '600' }], 'title-lg': ['20px', { lineHeight: '1.4', fontWeight: '600' }],
        'title-md': ['16px', { lineHeight: '1.5', fontWeight: '600' }], 'body-lg': ['18px', { lineHeight: '1.56' }],
        'body-md': ['16px', { lineHeight: '1.625' }], 'body-sm': ['14px', { lineHeight: '1.57' }],
        'label-lg': ['15px', { lineHeight: '1.33', fontWeight: '600' }], 'label-md': ['13px', { lineHeight: '1.38', fontWeight: '600' }],
        'label-eyebrow': ['12px', { lineHeight: '1.33', letterSpacing: '1.8px', fontWeight: '700' }], 'mono-index': ['14px', { lineHeight: '1.43', fontWeight: '600' }],
      },
      transitionDuration: { 'state-change': '150ms', 'image-zoom': '450ms' },
      transitionTimingFunction: { 'state-change': 'ease-out', 'image-zoom': 'cubic-bezier(0.2, 0, 0, 1)' },
    },
  },
};
