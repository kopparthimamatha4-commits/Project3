import React from 'react';

interface LogoutDoorIconProps {
    className?: string;
}

export const LogoutDoorIcon: React.FC<LogoutDoorIconProps> = ({ className = '' }) => {
    return (
        <svg
            viewBox="0 0 40 40"
            fill="none"
            className={`w-5 h-5 ${className} group`}
            xmlns="http://www.w3.org/2000/svg"
        >
            <g transform="translate(-22, -8) scale(1.4)">
                <style>{`
                /* LOGOUT ANIMATION (Namespaced) */
                .logout-leg-left { transform: rotate(25deg); }
                .logout-leg-right { transform: rotate(-25deg); }
                .logout-arm-left { transform: rotate(-30deg); }
                .logout-arm-right { transform: rotate(30deg); }

                /* REVERSED WALK (Exit) - 3 CONTROLLED SHORT STEPS */
                @keyframes logout-walkExit {
                    /* PRE-LOOP: Waiting (0-20%) */
                    0%, 20% { transform: translateX(24px) translateY(0) scale(0.6); opacity: 0; }
                    
                    /* APPEAR (20-30%) */
                    30% { transform: translateX(24px) translateY(0) scale(0.6); opacity: 1; }
                    
                    /* STEP 1 (30-50%): 24 -> 18px */
                    40% { transform: translateX(21px) translateY(-1px) scale(0.75); } /* Peak */
                    50% { transform: translateX(18px) translateY(0) scale(0.85); opacity: 1; } /* Contact */
                    
                    /* STEP 2 (50-70%): 18 -> 12px */
                    60% { transform: translateX(15px) translateY(-1px) scale(0.90); } /* Peak */
                    70% { transform: translateX(12px) translateY(0) scale(0.95); opacity: 1; } /* Contact */

                    /* STEP 3 (70-90%): 12 -> 6px */
                    80% { transform: translateX(9px) translateY(-1px) scale(0.98); } /* Peak */
                    90% { transform: translateX(6px) translateY(0) scale(1); opacity: 1; } /* Contact */
                    
                    /* FADE OUT (90-100%): Hold pos & fade */
                    100% { transform: translateX(4px) translateY(0) scale(1); opacity: 0; } 
                }

                /* LEG LEFT (Front Leg in Flip) */
                @keyframes logout-legLeftAnim {
                    0%, 25% { transform: rotate(15deg); } /* Stance start */
                    
                    /* Step 1 (30-50%): Stance (Front to Back) */
                    30% { transform: rotate(15deg); }
                    50% { transform: rotate(-15deg); } 
                    
                    /* Step 2 (50-70%): Swing (Back to Front) */
                    60% { transform: rotate(5deg); } /* Mid-Swing */
                    70% { transform: rotate(15deg); } 
                    
                    /* Step 3 (70-90%): Stance (Front to Back) */
                    90% { transform: rotate(-15deg); }
                    
                    100% { transform: rotate(-15deg); }
                }

                /* LEG RIGHT (Back Leg in Flip) */
                @keyframes logout-legRightAnim {
                    0%, 25% { transform: rotate(-15deg); } /* Swing start */
                    
                    /* Step 1 (30-50%): Swing (Back to Front) */
                    30% { transform: rotate(-15deg); }
                    50% { transform: rotate(15deg); }
                    
                    /* Step 2 (50-70%): Stance (Front to Back) */
                    60% { transform: rotate(0deg); } 
                    70% { transform: rotate(-15deg); }
                    
                    /* Step 3 (70-90%): Swing (Back to Front) */
                    90% { transform: rotate(15deg); }
                    
                    100% { transform: rotate(15deg); }
                }

                /* ARMS: Opposite to legs (-20 to 20) */
                @keyframes logout-armLeftSequence {
                    0%, 30% { transform: rotate(-20deg); }
                    50% { transform: rotate(20deg); }
                    70% { transform: rotate(-20deg); }
                    90% { transform: rotate(20deg); }
                    100% { transform: rotate(20deg); }
                }

                @keyframes logout-armRightSequence {
                    0%, 30% { transform: rotate(20deg); }
                    50% { transform: rotate(-20deg); }
                    70% { transform: rotate(20deg); }
                    90% { transform: rotate(-20deg); }
                    100% { transform: rotate(-20deg); }
                }

                /* Door Opens with Bounce -> Stays Open -> Closes at end */
                @keyframes logout-doorOpenSequence {
                    0% { transform: scaleX(1) skewY(0deg); }
                    25% { transform: scaleX(0.25) skewY(12deg); } /* Open */
                    75% { transform: scaleX(0.25) skewY(12deg); } /* Hold Open */
                    100% { transform: scaleX(1) skewY(0deg); } /* Close */
                }

                /* Default States & Smooth Reset Transitions */
                .logout-person-anim { 
                    opacity: 0; 
                    transition: all 0.5s ease-out;
                }
                .logout-leg-left, .logout-leg-right, .logout-arm-left, .logout-arm-right, .logout-door-anim {
                    transition: all 0.5s ease-out;
                }

                /* HOVER TRIGGERS */
                .group:hover .logout-person-anim { animation: logout-walkExit 4s linear forwards; }
                .group:hover .logout-leg-left { animation: logout-legLeftAnim 4s linear forwards; }
                .group:hover .logout-leg-right { animation: logout-legRightAnim 4s linear forwards; }
                .group:hover .logout-arm-left { animation: logout-armLeftSequence 4s linear forwards; }
                .group:hover .logout-arm-right { animation: logout-armRightSequence 4s linear forwards; }
                .group:hover .logout-door-anim { animation: logout-doorOpenSequence 4s cubic-bezier(0.34, 1.56, 0.64, 1) forwards; }
                
                .logout-door-anim {
                    transform-origin: 36px 20px;
                    transition: transform 0.5s ease-out;
                }
            `}</style>

                {/* The Black Void / Interior */}
                <rect x="23" y="8" width="14" height="24" rx="2" className="fill-slate-900 dark:fill-black/50 shadow-inner" />

                {/* Person Group - FACING LEFT (Scale X -1) */}
                <g className="logout-person-anim" style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
                    <g transform="scale(-1, 1) translate(-22, 0)"> {/* Flip and readjust position center relative to 11 */}
                        {/* WRAPPER FOR FLIP */}
                        <g transform="translate(22, 0) scale(-1, 1)">
                            {/* Back Leg (Right) */}
                            <g className="logout-leg-right" style={{ transformOrigin: '11px 23px' }}>
                                <path d="M11 23 L11 32" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="stroke-current" />
                            </g>

                            {/* Front Leg (Left) */}
                            <g className="logout-leg-left" style={{ transformOrigin: '11px 23px' }}>
                                <path d="M11 23 L11 32" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="stroke-current" />
                            </g>

                            {/* Torso */}
                            <path d="M11 16 V23" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="stroke-current" />

                            {/* Back Arm (Left) */}
                            <g className="logout-arm-left" style={{ transformOrigin: '11px 17px' }}>
                                <path d="M11 17 L11 23.5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className="stroke-current" />
                            </g>

                            {/* Front Arm (Right) */}
                            <g className="logout-arm-right" style={{ transformOrigin: '11px 17px' }}>
                                <path d="M11 17 L11 23.5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className="stroke-current" />
                            </g>

                            {/* Head */}
                            <circle cx="11" cy="12.5" r="3" className="fill-current" />
                        </g>
                    </g>
                </g>

                {/* Door Group */}
                <g className="logout-door-anim">
                    <rect x="22" y="8" width="14" height="24" rx="2" className="fill-current" />
                    <circle cx="25" cy="20" r="1.5" className="fill-white" />
                </g>
            </g>
        </svg>
    );
};
