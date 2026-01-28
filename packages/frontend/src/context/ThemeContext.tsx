import React, { createContext, useContext, useEffect, useState } from 'react';

type Theme = 'light' | 'dark' | 'system';

interface ThemeContextType {
    theme: Theme;
    setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
    const [theme, setTheme] = useState<Theme>('light'); // Default to light
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);

        // Only run on client side
        if (typeof window === 'undefined') return;

        // Load from local storage
        let savedTheme: Theme | null = null;
        try {
            savedTheme = localStorage.getItem('theme') as Theme;
        } catch (e) {
            console.warn('LocalStorage access denied', e);
        }

        if (savedTheme) {
            setTheme(savedTheme);
        } else {
            // Or check system
            try {
                if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
                    setTheme('dark');
                }
            } catch (e) {
                console.warn('matchMedia access denied', e);
            }
        }
    }, []);

    useEffect(() => {
        // Only run on client side
        if (typeof window === 'undefined') return;

        const root = window.document.documentElement;
        root.classList.remove('light', 'dark');

        if (theme === 'system') {
            try {
                const systemTheme = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
                root.classList.add(systemTheme);
            } catch (e) {
                console.warn('matchMedia access denied', e);
                root.classList.add('light'); // Fallback
            }
            return;
        }

        root.classList.add(theme);
        try {
            localStorage.setItem('theme', theme);
        } catch (e) {
            console.warn('LocalStorage access denied during set', e);
        }

        // Save to backend if user is logged in (optional implementation here, usually done in the settings component or dedicated sync)
    }, [theme]);

    // Prevent flash of unstyled content
    if (!mounted) {
        return null;
    }

    return (
        <ThemeContext.Provider value={{ theme, setTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const context = useContext(ThemeContext);
    if (context === undefined) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
}
