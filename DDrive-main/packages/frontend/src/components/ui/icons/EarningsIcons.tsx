import React from 'react';

// Brand Colors
const COLORS = {
    deepBlue: '#1A3A86',
    tealGreen: '#20B59A',
    gold: '#F59E0B',
};

export const CarIllustration = ({ size = 48, className = "" }: { size?: number, className?: string }) => (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <circle cx="24" cy="24" r="22" fill="#F0F9FF" fillOpacity="0.5" />
        <path d="M14 26H34L31.5 18H16.5L14 26Z" fill={COLORS.deepBlue} fillOpacity="0.2" />
        <path d="M14 26V32H17V34H19V32H29V34H31V32H34V26" stroke={COLORS.deepBlue} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M14 26H34L31.5 18H16.5L14 26Z" stroke={COLORS.deepBlue} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M17 32H19" stroke={COLORS.deepBlue} strokeWidth="2" strokeLinecap="round" />
        <path d="M29 32H31" stroke={COLORS.deepBlue} strokeWidth="2" strokeLinecap="round" />
    </svg>
);

export const WalletIllustration = ({ size = 48, className = "" }: { size?: number, className?: string }) => (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <circle cx="24" cy="24" r="22" fill="#ECFDF5" fillOpacity="0.5" />
        <rect x="12" y="16" width="24" height="16" rx="2" stroke={COLORS.tealGreen} strokeWidth="2" />
        <path d="M12 20H36" stroke={COLORS.tealGreen} strokeWidth="2" />
        <path d="M28 26H32" stroke={COLORS.tealGreen} strokeWidth="2" strokeLinecap="round" />
    </svg>
);

export const ClockIllustration = ({ size = 48, className = "" }: { size?: number, className?: string }) => (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <circle cx="24" cy="24" r="22" fill="#FEF3C7" fillOpacity="0.3" />
        <circle cx="24" cy="24" r="10" stroke="#D97706" strokeWidth="2" />
        <path d="M24 18V24L28 26" stroke="#D97706" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

export const GiftIllustration = ({ size = 48, className = "" }: { size?: number, className?: string }) => (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <circle cx="24" cy="24" r="22" fill="#F3E8FF" fillOpacity="0.5" />
        <rect x="14" y="20" width="20" height="14" rx="1" stroke="#9333EA" strokeWidth="2" />
        <path d="M24 20V34" stroke="#9333EA" strokeWidth="2" />
        <path d="M18 20V17C18 15.3431 19.3431 14 21 14H24C24 14 27 14 27 17C27 20 24 20 24 20" stroke="#9333EA" strokeWidth="2" strokeLinecap="round" />
    </svg>
);

export const StarIllustration = ({ size = 48, className = "" }: { size?: number, className?: string }) => (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <circle cx="24" cy="24" r="22" fill="#FFFBEB" fillOpacity="1" />
        <path d="M24 16L26.472 20.8944L31.9059 21.691L28.026 25.5613L28.8541 30.938L24 28.4553L19.1459 30.938L19.974 25.5613L16.0941 21.691L21.528 20.8944L24 16Z" fill={COLORS.gold} stroke={COLORS.gold} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

export const ShieldIllustration = ({ size = 48, className = "" }: { size?: number, className?: string }) => (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <circle cx="24" cy="24" r="22" fill="#EFF6FF" fillOpacity="1" />
        <path d="M24 16L17 19V25C17 30.2 20.4 34.6 24 36C27.6 34.6 31 30.2 31 25V19L24 16Z" stroke={COLORS.deepBlue} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M24 22L27 25L23.5 29L21 26.5" stroke={COLORS.tealGreen} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);
