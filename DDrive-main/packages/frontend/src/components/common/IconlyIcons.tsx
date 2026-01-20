
import React from 'react';

type IconlyIconProps = {
    size?: number;
    color?: string;
    className?: string;
}

const IconWrapper: React.FC<IconlyIconProps & { children: React.ReactNode, viewBox?: string }> = ({ size = 24, color = "currentColor", className = "", viewBox = "0 0 24 24", children }) => (
    <svg width={size} height={size} viewBox={viewBox} fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        {children}
    </svg>
);

// User Provided Home Icon
export const IconlyHome = (props: IconlyIconProps) => (
    <IconWrapper {...props} viewBox="0 0 24 24">
        <path d="M9.34302 16.1354H15.158" stroke={props.color || "currentColor"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12.2501 22C4.62306 22 2.66406 22 2.66406 13.713C2.66406 8.082 3.27806 8.475 6.58306 5.41C8.02906 4.246 10.2791 2 12.2221 2C14.1641 2 16.4591 4.235 17.9181 5.41C21.2231 8.475 21.8361 8.082 21.8361 13.713C21.8361 20.228 20.6251 21.621 16.4021 21.919" stroke={props.color || "currentColor"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </IconWrapper>
);

// Iconly Activity (Clock/History)
export const IconlyActivity = (props: IconlyIconProps) => (
    <IconWrapper {...props} viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="9" stroke={props.color || "currentColor"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12 7V12L15 15" stroke={props.color || "currentColor"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </IconWrapper>
);
export const IconlyTime = IconlyActivity;

// Iconly Wallet
export const IconlyWallet = (props: IconlyIconProps) => (
    <IconWrapper {...props} viewBox="0 0 24 24">
        <path d="M18.5 20H5.5C3.57 20 2 18.43 2 16.5V7.5C2 5.57 3.57 4 5.5 4H18.5C20.43 4 22 5.57 22 7.5V16.5C22 18.43 20.43 20 18.5 20Z" stroke={props.color || "currentColor"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M18 12L22 12" stroke={props.color || "currentColor"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M18.5 9H18.1C16.94 9 16 9.94 16 11.1V12.9C16 14.06 16.94 15 18.1 15H18.5" stroke={props.color || "currentColor"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </IconWrapper>
);

// Iconly Profile
export const IconlyProfile = (props: IconlyIconProps) => (
    <IconWrapper {...props} viewBox="0 0 24 24">
        <path d="M12 12C14.7614 12 17 9.76142 17 7C17 4.23858 14.7614 2 12 2C9.23858 2 7 4.23858 7 7C7 9.76142 9.23858 12 12 12Z" stroke={props.color || "currentColor"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M20.5901 22C20.5901 18.13 16.7402 15 12.0002 15C7.26015 15 3.41016 18.13 3.41016 22" stroke={props.color || "currentColor"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </IconWrapper>
);

// Iconly Setting
export const IconlySetting = (props: IconlyIconProps) => (
    <IconWrapper {...props} viewBox="0 0 24 24">
        <path d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z" stroke={props.color || "currentColor"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M2 12H22" stroke={props.color || "currentColor"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1 5" />
        <circle cx="12" cy="12" r="9" stroke={props.color || "currentColor"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </IconWrapper>
);

// Iconly Support (Exclamation in Circle)
export const IconlySupport = (props: IconlyIconProps) => (
    <IconWrapper {...props} viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="9" stroke={props.color || "currentColor"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12 8V12" stroke={props.color || "currentColor"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12 16H12.01" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </IconWrapper>
);

// Iconly Logout
export const IconlyLogout = (props: IconlyIconProps) => (
    <IconWrapper {...props} viewBox="0 0 24 24">
        <path d="M15 12H3" stroke={props.color || "currentColor"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M8 8L3.5 12.5L8 17" stroke={props.color || "currentColor"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M21 4V20C21 21.1046 20.1046 22 19 22H11" stroke={props.color || "currentColor"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M11 2H19C20.1046 2 21 2.89543 21 4" stroke={props.color || "currentColor"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </IconWrapper>
);

// Iconly Car (Daily)
export const IconlyCar = (props: IconlyIconProps) => (
    <IconWrapper {...props} viewBox="0 0 24 24">
        <path d="M19.5 8H4.5C3.12 8 2 9.12 2 10.5V17C2 17.83 2.67 18.5 3.5 18.5H4.5C5.33 18.5 6 17.83 6 17V16.5H18V17C18 17.83 18.67 18.5 19.5 18.5H20.5C21.33 18.5 22 17.83 22 17V10.5C22 9.12 20.88 8 19.5 8Z" stroke={props.color || "currentColor"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M4 8L6.44 3.56C6.67 3.14 7.1 2.89 7.57 2.89H16.43C16.9 2.89 17.33 3.14 17.56 3.56L20 8" stroke={props.color || "currentColor"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M6 13H8" stroke={props.color || "currentColor"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M16 13H18" stroke={props.color || "currentColor"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </IconWrapper>
);


// Iconly Star (Safe)
export const IconlyStar = (props: IconlyIconProps) => (
    <IconWrapper {...props} viewBox="0 0 24 24">
        <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" stroke={props.color || "currentColor"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </IconWrapper>
);

// Iconly Location (Outstation)
export const IconlyLocation = (props: IconlyIconProps) => (
    <IconWrapper {...props} viewBox="0 0 24 24">
        <path d="M12 21C16 16.8 19 13 19 8.5C19 4.9 15.9 2 12 2C8.1 2 5 4.9 5 8.5C5 13 8 16.8 12 21Z" stroke={props.color || "currentColor"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="12" cy="8.5" r="2.5" stroke={props.color || "currentColor"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </IconWrapper>
);

// Iconly Shield
export const IconlyShield = (props: IconlyIconProps) => (
    <IconWrapper {...props} viewBox="0 0 24 24">
        <path d="M12 22C12 22 20 18 20 12V5L12 2L4 5V12C4 18 12 22 12 22Z" stroke={props.color || "currentColor"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </IconWrapper>
);

// Iconly Compass
export const IconlyCompass = (props: IconlyIconProps) => (
    <IconWrapper {...props} viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="9" stroke={props.color || "currentColor"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M14.5 9.5L9.5 14.5" stroke={props.color || "currentColor"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M16 8L8 16" stroke={props.color || "currentColor"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </IconWrapper>
);

export const IconlyDiscount = (props: IconlyIconProps) => (
    <IconWrapper {...props} viewBox="0 0 24 24">
        <path d="M21 16V8C21 6.89543 20.1046 6 19 6H5C3.89543 6 3 6.89543 3 8V16C3 17.1046 3.89543 18 5 18H19C20.1046 18 21 17.1046 21 16Z" stroke={props.color || "currentColor"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12 12H12.01" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="7" cy="12" r="0.5" fill={props.color || "currentColor"} />
    </IconWrapper>
);

export const IconlyNotification = (props: IconlyIconProps) => (
    <IconWrapper {...props} viewBox="0 0 24 24">
        <path d="M18 8C18 6.4087 17.3679 4.88258 16.2426 3.75736C15.1174 2.63214 13.5913 2 12 2C10.4087 2 8.88258 2.63214 7.75736 3.75736C6.63214 4.88258 6 6.4087 6 8C6 15 3 17 3 17H21C21 17 18 15 18 8Z" stroke={props.color || "currentColor"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M13.73 21C13.5542 21.3031 13.3019 21.5547 12.9982 21.7295C12.6946 21.9044 12.3504 21.9965 12 21.9965C11.6496 21.9965 11.3054 21.9044 11.0018 21.7295" stroke={props.color || "currentColor"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </IconWrapper>
);

export const IconlyShieldDone = (props: IconlyIconProps) => (
    <IconWrapper {...props} viewBox="0 0 24 24">
        <path d="M4.31245 12.879C4.31245 19.283 11.9845 21.606 11.9845 21.606C11.9845 21.606 19.6565 19.283 19.6565 12.879C19.6565 6.474 19.9345 5.974 19.3195 5.358C18.7035 4.742 12.9905 2.75 11.9845 2.75C10.9785 2.75 5.26545 4.742 4.65045 5.358C4.13767 5.87079 4.2445 5.17473 4.29467 9" stroke={props.color || "currentColor"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M9.38574 11.8746L11.2777 13.7696L15.1757 9.8696" stroke={props.color || "currentColor"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </IconWrapper>
);

export const IconlyEarth = (props: IconlyIconProps) => (
    <IconWrapper {...props} viewBox="0 0 24 24">
        <path fillRule="evenodd" clipRule="evenodd" d="M12 3C16.9709 3 21 7.02908 21 12C21 16.9709 16.9709 21 12 21C7.02908 21 3 16.9709 3 12C3 7.02908 7.02908 3 12 3Z" stroke={props.color || "currentColor"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M6.61654 4.90234C6.61654 4.90234 8.79405 10.9046 3 12.0002" stroke={props.color || "currentColor"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M3.88965 15.9119C4.82565 15.9771 6.5303 15.6969 9.03084 13.8989C12.0081 11.7544 12.6921 16.2865 11.7464 20.987" stroke={props.color || "currentColor"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12.4035 3C12.4035 3 11.7906 5.53654 13.5448 6.90843C15.2991 8.27935 16.6097 8.17913 16.8276 9.9227C17.0456 11.6663 14.8934 11.9591 16.4676 14.5541C17.5068 16.2675 18.6802 17.3397 18.6364 18.049" stroke={props.color || "currentColor"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </IconWrapper>
);

export const IconlyTimeCircle = (props: IconlyIconProps) => (
    <IconWrapper {...props} viewBox="0 0 24 24">
        <path d="M8.017 20.227C5.037 18.691 3 15.583 3 12C3 6.891 7.142 2.75 12.25 2.75C17.359 2.75 21.5 6.891 21.5 12C21.5 17.108 17.359 21.25 12.25 21.25" stroke={props.color || "currentColor"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M16.4406 12.7673L11.9106 12.6933V7.84631" stroke={props.color || "currentColor"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </IconWrapper>
);

// Added Document Icon (Paper)
export const IconlyDocument = (props: IconlyIconProps) => (
    <IconWrapper {...props} viewBox="0 0 24 24">
        <path d="M15.24 22H7.24C4.12 22 2.15 19.86 2.15 16.62V7.38C2.15 4.14 4.12 2 7.24 2H15.24C18.36 2 20.33 4.14 20.33 7.38V16.62C20.33 19.86 18.36 22 15.24 22Z" stroke={props.color || "currentColor"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M14.6596 11.75H14.7396" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M11.2305 11.75H11.3105" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M7.78857 11.75H7.86857" stroke={props.color || "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M14.6596 7.75H7.78964" stroke={props.color || "currentColor"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M11.3396 15.75H7.78964" stroke={props.color || "currentColor"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </IconWrapper>
);
