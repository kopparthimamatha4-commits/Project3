// D-Drive Official Brand Colors
// Use ONLY these colors across the entire application
// Strict 60-30-10 Rule

export const BRAND_COLORS = {
    // Primary Brand Colors (30% usage)
    deepBlue: '#1A3A86',
    deepBlueHover: '#153070',
    tealGreen: '#20B59A',
    tealGreenHover: '#1A9B84',

    // Neutral Colors (60% usage)
    white: '#FFFFFF',
    lightGray: '#F4F4F4',

    // Text Colors (10% usage)
    black: '#000000',
    darkGray: '#333333',
    mediumGray: '#666666',
    lightTextGray: '#999999',

    // UI Elements
    border: '#E0E0E0',
    inputBorder: '#D1D5DB',

    // Status Colors (functional only)
    success: '#20B59A', // Use Teal
    error: '#DC2626',
    warning: '#F59E0B',
} as const;

// 60-30-10 Rule Helper
export const COLOR_USAGE = {
    // 60% - Backgrounds
    backgrounds: [BRAND_COLORS.white, BRAND_COLORS.lightGray],

    // 30% - Brand Elements
    brandElements: [BRAND_COLORS.deepBlue, BRAND_COLORS.tealGreen],

    // 10% - Text & Accents
    textAndAccents: [BRAND_COLORS.black, BRAND_COLORS.darkGray, BRAND_COLORS.mediumGray],
} as const;

// Typography Scale - Minimal Sizes
export const TYPOGRAPHY = {
    // Font Family
    fontFamily: {
        sans: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    },

    // Font Weights
    fontWeight: {
        normal: 400,
        medium: 500,
        semibold: 600,
        bold: 700,
    },

    // Headings
    h1: { size: '24px', weight: 700, color: BRAND_COLORS.black },
    h2: { size: '18px', weight: 700, color: BRAND_COLORS.black },
    h3: { size: '16px', weight: 600, color: BRAND_COLORS.darkGray },

    // Body
    body: { size: '14px', weight: 400, color: BRAND_COLORS.darkGray },
    bodySmall: { size: '12px', weight: 400, color: BRAND_COLORS.mediumGray },
    caption: { size: '11px', weight: 400, color: BRAND_COLORS.lightTextGray },

    // Labels
    label: { size: '12px', weight: 600, color: BRAND_COLORS.darkGray },
} as const;

// Spacing Scale (use ONLY these values)
export const SPACING = {
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '24px',
    xl: '32px',
    '2xl': '48px',
    '3xl': '64px',
} as const;

// Border Radius
export const BORDER_RADIUS = {
    sm: '6px',
    md: '8px',
    lg: '12px',
    xl: '16px',
    full: '9999px',
} as const;

// Shadows - Minimal
export const SHADOWS = {
    sm: '0 1px 2px 0 rgba(0, 0, 0, 0.03)',
    card: '0 2px 8px rgba(0, 0, 0, 0.04)',
    button: '0 2px 4px rgba(26, 58, 134, 0.15)',
    buttonHover: '0 4px 8px rgba(26, 58, 134, 0.2)',
    modal: '0 10px 20px rgba(0, 0, 0, 0.08)',
} as const;

// Transitions
export const TRANSITIONS = {
    fast: '0.15s ease-in-out',
    normal: '0.2s ease-in-out',
    slow: '0.3s ease-in-out',
} as const;
