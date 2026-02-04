
import React from 'react';
import {
    Home,
    Clock,
    Wallet,
    FileText,
    Settings,
    CircleHelp,
    LogOut,
    User,
    MapPin,
    ShieldCheck,
    Bell,
    Car,
    Star,
    Compass,
    Globe,
    Percent
} from 'lucide-react';

// --- Type Definition ---
type IconProps = {
    size?: number;
    color?: string;
    className?: string;
    style?: React.CSSProperties;
    opacity?: number;
    strokeWidth?: number;
};

// --- Standardized Wrapper ---
// Wraps Lucide icons to ensure strict consistency with the requested API ID
const LucideWrapper = (IconComponent: React.ElementType, props: IconProps) => {
    const { size = 24, color = "currentColor", className = "", style, opacity, strokeWidth = 1.75 } = props;
    return (
        <IconComponent
            size={size}
            color={color}
            strokeWidth={strokeWidth}
            className={className}
            style={{ ...style, opacity }}
        />
    );
};

// --- 1. Home ---
export const IconlyHome = (props: IconProps) => LucideWrapper(Home, props);

// --- 2. History / Time ---
export const IconlyActivity = (props: IconProps) => LucideWrapper(Clock, props);
export const IconlyTime = IconlyActivity;
export const IconlyTimeCircle = IconlyActivity;

// --- 3. Wallet ---
export const IconlyWallet = (props: IconProps) => LucideWrapper(Wallet, props);

// --- 4. Document ---
export const IconlyDocument = (props: IconProps) => LucideWrapper(FileText, props);

// --- 5. Settings ---
export const IconlySetting = (props: IconProps) => LucideWrapper(Settings, props);

// --- 6. Support ---
export const IconlySupport = (props: IconProps) => LucideWrapper(CircleHelp, props);

// --- 7. Logout ---
export const IconlyLogout = (props: IconProps) => LucideWrapper(LogOut, props);

// --- 8. Profile ---
export const IconlyProfile = (props: IconProps) => LucideWrapper(User, props);

// --- 9. Location / Map ---
export const IconlyLocation = (props: IconProps) => LucideWrapper(MapPin, props);
// Aliases
export const IconlyCompass = (props: IconProps) => LucideWrapper(Compass, props);
export const IconlyEarth = (props: IconProps) => LucideWrapper(Globe, props);

// --- 10. Star ---
export const IconlyStar = (props: IconProps) => LucideWrapper(Star, props);

// --- 11. Notification ---
export const IconlyNotification = (props: IconProps) => LucideWrapper(Bell, props);

// --- 12. Car ---
export const IconlyCar = (props: IconProps) => LucideWrapper(Car, props);

// --- 13. Shield ---
export const IconlyShield = (props: IconProps) => LucideWrapper(ShieldCheck, props);
export const IconlyShieldDone = IconlyShield;

// --- 14. Discount ---
export const IconlyDiscount = (props: IconProps) => LucideWrapper(Percent, props);

// Legacy export if needed directly
export const IconWrapper = ({ children }: { children: React.ReactNode }) => <>{children}</>;
