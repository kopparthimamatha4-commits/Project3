import React from 'react';

interface AuthDoorIconProps {
    className?: string;
}

export const AuthDoorIcon: React.FC<AuthDoorIconProps> = ({ className = '' }) => {
    return (
        <svg
            viewBox="0 0 40 40"
            fill="none"
            className={`w-8 h-8 ${className}`}
            xmlns="http://www.w3.org/2000/svg"
        >
            <style>{`
                /* IDLE STATE (Default) - Walking Stance */
                .leg-left { transform: rotate(25deg); }
                .leg-right { transform: rotate(-25deg); }
                .arm-left { transform: rotate(-30deg); }
                /* Right arm (front) slightly bent forward at elbow in rest? Pictograms usually just straight angled */
                .arm-right { transform: rotate(30deg); }

                /* ANIMATION DEFINITIONS */
                @keyframes walkEnter {
                    /* Walk Approach */
                    0% { transform: translateX(0) translateY(0) scale(1); opacity: 1; }
                    10% { transform: translateX(2px) translateY(-1px); }
                    20% { transform: translateX(4.5px) translateY(0); }
                    30% { transform: translateX(7px) translateY(-1px); }
                    40% { transform: translateX(9px) translateY(0); }
                    
                    /* WAIT (Stand Still) */
                    60% { transform: translateX(9px) translateY(0); }
                    
                    /* ENTER */
                    72% { transform: translateX(18px) translateY(-1px) scale(0.8); opacity: 1; }
                    85% { transform: translateX(24px) translateY(0) scale(0.6); opacity: 0; }
                    100% { transform: translateX(24px) translateY(0) scale(0.6); opacity: 0; }
                }
                
                @keyframes legLeftAnim {
                    0% { transform: rotate(25deg); }
                    10% { transform: rotate(-10deg); }
                    20% { transform: rotate(-25deg); }
                    30% { transform: rotate(0deg); }
                    40% { transform: rotate(0deg); }
                    60% { transform: rotate(0deg); }
                    72% { transform: rotate(25deg); }
                    100% { transform: rotate(0deg); }
                }

                @keyframes legRightAnim {
                    0% { transform: rotate(-25deg); }
                    10% { transform: rotate(10deg); }
                    20% { transform: rotate(25deg); }
                    30% { transform: rotate(0deg); }
                    40% { transform: rotate(0deg); }
                    60% { transform: rotate(0deg); }
                    72% { transform: rotate(-25deg); }
                    100% { transform: rotate(0deg); }
                }

                @keyframes armLeftSequence {
                    0% { transform: rotate(-30deg); }
                    10% { transform: rotate(0deg); }
                    20% { transform: rotate(30deg); }
                    30% { transform: rotate(0deg); }
                    40% { transform: rotate(0deg); }
                    60% { transform: rotate(0deg); }
                    72% { transform: rotate(-30deg); }
                    100% { transform: rotate(0deg); }
                }

                @keyframes armRightSequence {
                    0% { transform: rotate(30deg); }
                    10% { transform: rotate(0deg); }
                    20% { transform: rotate(-30deg); }
                    30% { transform: rotate(0deg); }
                    40% { transform: rotate(0deg); }
                    
                    /* REACH (-60 to reach knob) - Hand Angle Adjusted for new arm shape */
                    45%, 58% { transform: rotate(-60deg); }
                    65% { transform: rotate(0deg); }
                    
                    72% { transform: rotate(30deg); }
                    100% { transform: rotate(0deg); }
                }

                @keyframes doorSequence {
                    0%, 50% { transform: scaleX(1) skewY(0deg); }
                    60%, 85% { transform: scaleX(0.25) skewY(5deg); }
                    95%, 100% { transform: scaleX(1) skewY(0deg); }
                }

                .group:hover .person-anim { animation: walkEnter 3s cubic-bezier(0.45, 0, 0.55, 1) forwards; }
                .group:hover .leg-left { animation: legLeftAnim 3s linear forwards; }
                .group:hover .leg-right { animation: legRightAnim 3s linear forwards; }
                .group:hover .arm-left { animation: armLeftSequence 3s linear forwards; }
                .group:hover .arm-right { animation: armRightSequence 3s ease-in-out forwards; }
                .group:hover .door-anim { animation: doorSequence 3s cubic-bezier(0.4, 0, 0.2, 1) forwards; }
                
                .door-anim {
                    transform: scaleX(1) skewY(0);
                    transform-origin: 36px 20px;
                    transition: transform 0.3s ease-out;
                }
            `}</style>

            {/* The Black Void / Interior */}
            <rect x="23" y="8" width="14" height="24" rx="2" className="fill-slate-900 shadow-inner" />

            {/* Person Group - UPDATED STRUCTURE */}
            {/* Added proper gaps by using distinct origin points and stroke widths that don't overlap excessively at joints */}
            <g className="person-anim" style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>

                {/* Back Leg (Right) - Pivots at Hip */}
                <g className="leg-right" style={{ transformOrigin: '11px 23px' }}>
                    {/* Added 'Bend' to match pictogram knee? Standard pictogram usually straight or slightly bent. Keeping straight but ensured distinct stroke */}
                    <path
                        d="M11 23 L11 32"
                        stroke="currentColor"
                        strokeWidth="4.5"
                        strokeLinecap="round"
                        className="stroke-blue-600"
                    />
                </g>

                {/* Front Leg (Left) - Pivots at Hip */}
                <g className="leg-left" style={{ transformOrigin: '11px 23px' }}>
                    <path
                        d="M11 23 L11 32"
                        stroke="currentColor"
                        strokeWidth="4.5"
                        strokeLinecap="round"
                        className="stroke-blue-600"
                    />
                </g>

                {/* Torso - Solid Block */}
                <path
                    d="M11 16 V23"
                    stroke="currentColor"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                    className="stroke-blue-600"
                />

                {/* Back Arm (Left) - Pivots at Shoulder */}
                {/* Slight offset in pivot if needed, but standard pictogram uses central pivot. 
                    Structure: Angled arms. Using a polyline to show 'elbow' if requested? 
                    User asked to match image structure. Image shows slightly bent elbows.
                    Let's stick to straight for clean 'gap' unless user insists on bends. 
                    The 'gap' is achieved by the arm angle being significant (30deg).
                */}
                <g className="arm-left" style={{ transformOrigin: '11px 17px' }}>
                    <path
                        d="M11 17 L11 23.5" /* 6.5 length */
                        stroke="currentColor"
                        strokeWidth="3.8" /* Slightly thinner than body for definition? Or same? User wanted structure. Same width is standard. */
                        strokeLinecap="round"
                        className="stroke-blue-600"
                    />
                </g>

                {/* Front Arm (Right) - Pivots at Shoulder */}
                <g className="arm-right" style={{ transformOrigin: '11px 17px' }}>
                    <path
                        d="M11 17 L11 23.5"
                        stroke="currentColor"
                        strokeWidth="3.8"
                        strokeLinecap="round"
                        className="stroke-blue-600"
                    />
                </g>

                {/* Head - Slightly larger and clearly separated */}
                <circle cx="11" cy="12.5" r="3" className="fill-blue-600" />
            </g>

            {/* Door Group */}
            <g className="door-anim">
                <rect x="22" y="8" width="14" height="24" rx="2" className="fill-blue-600" />
                <circle cx="25" cy="20" r="1.5" className="fill-white" />
            </g>
        </svg>
    );
};
