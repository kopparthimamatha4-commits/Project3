/**
 * D-Drive Color System
 * Following 60-30-10 Color Theory Rule
 * 
 * DRIVER APP THEME:
 * - Primary (60%): Darker Emerald Green (#047857 / emerald-700)
 * - Secondary (30%): Neutral Slate
 * - Accent (10%): Bright Emerald for CTAs
 */

export const driverTheme = {
    // Primary Colors (60% - Main backgrounds, large areas)
    primary: {
        light: 'bg-emerald-50',
        DEFAULT: 'bg-emerald-700', // Darker green for better contrast
        dark: 'bg-emerald-800',
        gradient: 'bg-gradient-to-br from-emerald-700 to-emerald-800',
    },

    // Secondary Colors (30% - Supporting elements)
    secondary: {
        light: 'bg-slate-100',
        DEFAULT: 'bg-slate-200',
        dark: 'bg-slate-800',
    },

    // Accent Colors (10% - CTAs, highlights)
    accent: {
        emerald: 'bg-emerald-500', // Bright emerald for buttons
        success: 'bg-emerald-600',
        warning: 'bg-amber-500',
        danger: 'bg-red-500',
    },

    // Text Colors
    text: {
        primary: 'text-slate-900 dark:text-white',
        secondary: 'text-slate-600 dark:text-slate-400',
        accent: 'text-emerald-700 dark:text-emerald-400',
        onPrimary: 'text-white', // Text on emerald backgrounds
    },

    // Border Colors
    border: {
        light: 'border-slate-200 dark:border-slate-800',
        emerald: 'border-emerald-200 dark:border-emerald-900',
    }
};

/**
 * RIDER APP THEME:
 * - Primary (60%): Navy Blue
 * - Secondary (30%): Neutral Slate
 * - Accent (10%): Bright Blue
 */
export const riderTheme = {
    primary: {
        light: 'bg-blue-50',
        DEFAULT: 'bg-blue-900', // Dark navy blue
        dark: 'bg-blue-950',
        gradient: 'bg-gradient-to-br from-blue-900 to-blue-950',
    },

    secondary: {
        light: 'bg-slate-100',
        DEFAULT: 'bg-slate-200',
        dark: 'bg-slate-800',
    },

    accent: {
        blue: 'bg-blue-500',
        success: 'bg-blue-600',
        warning: 'bg-amber-500',
        danger: 'bg-red-500',
    },

    text: {
        primary: 'text-slate-900 dark:text-white',
        secondary: 'text-slate-600 dark:text-slate-400',
        accent: 'text-blue-700 dark:text-blue-400',
        onPrimary: 'text-white',
    },

    border: {
        light: 'border-slate-200 dark:border-slate-800',
        blue: 'border-blue-200 dark:border-blue-900',
    }
};

export default { driverTheme, riderTheme };
