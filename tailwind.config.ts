import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    colors: {
      background: '#F5F5F5',
      surface: '#FFFFFF',
      foreground: '#1A1A1A',
      muted: '#6B7280',
      border: '#1A1A1A',
      accent: '#FF008A',
      'accent-dark': '#CC006E',
      white: '#FFFFFF',
      transparent: 'transparent',
    },
    fontFamily: {
      mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'SF Mono', 'Menlo', 'Consolas', 'monospace'],
    },
    fontSize: {
      label: ['12px', { lineHeight: '1.3', fontWeight: '700', letterSpacing: '0.1em' }],
      small: ['14px', { lineHeight: '1.4' }],
      base: ['16px', { lineHeight: '1.5' }],
      lg: ['18px', { lineHeight: '1.4', fontWeight: '700' }],
      xl: ['24px', { lineHeight: '1.3', fontWeight: '700' }],
      '2xl': ['32px', { lineHeight: '1.2', fontWeight: '700' }],
      '3xl': ['48px', { lineHeight: '1.1', fontWeight: '700' }],
    },
    borderRadius: {
      none: '0',
      DEFAULT: '0',
    },
    borderWidth: {
      DEFAULT: '2px',
      0: '0',
      2: '2px',
    },
    spacing: {
      '0': '0',
      '1': '4px',
      '2': '8px',
      '3': '12px',
      '4': '16px',
      '6': '24px',
      '8': '32px',
      '12': '48px',
      '16': '64px',
    },
    extend: {},
  },
  plugins: [],
};

export default config;
