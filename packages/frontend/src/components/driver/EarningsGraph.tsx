import React from 'react';
import { BRAND_COLORS, BORDER_RADIUS, SHADOWS, SPACING, TYPOGRAPHY } from '../../styles/brand-colors';

interface DailyEarning {
    day: string;
    amount: number;
    label: string;
}

interface EarningsGraphProps {
    data: DailyEarning[];
}

export const EarningsGraph: React.FC<EarningsGraphProps> = ({ data }) => {
    const maxAmount = Math.max(...data.map(d => d.amount));

    return (
        <div className="graph-container">
            <div className="bars-container">
                {data.map((item, index) => {
                    const heightPercentage = (item.amount / 600) * 100; // Fixed scale based on max 600
                    return (
                        <div key={index} className="bar-group" style={{ animationDelay: `${index * 0.1}s` }}>
                            <div className="value-label">
                                {item.amount}
                            </div>
                            <div className="bar-wrapper">
                                <div
                                    className="bar"
                                    style={{ height: `${heightPercentage}%` }}
                                ></div>
                            </div>
                            <span className="day-label">{item.day}</span>
                        </div>
                    );
                })}
            </div>

            <style jsx>{`
                .graph-container {
                    background: ${BRAND_COLORS.white};
                    padding: ${SPACING.md} 0;
                    animation: fadeIn 0.6s ease-out forwards;
                    width: 100%;
                }

                .bars-container {
                    display: flex;
                    justify-content: space-between;
                    align-items: flex-end;
                    height: 180px;
                    padding-top: 20px;
                    width: 100%;
                }

                .bar-group {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 8px;
                    flex: 1;
                    min-width: 0; /* Allows flex items to shrink below content size if needed */
                    opacity: 0;
                    animation: slideUp 0.5s ease-out forwards;
                    cursor: pointer;
                }

                .value-label {
                    font-size: 12px;
                    font-weight: 600;
                    color: ${BRAND_COLORS.darkGray};
                    margin-bottom: 4px;
                }

                .bar-wrapper {
                    height: 140px;
                    width: 100%;
                    display: flex;
                    align-items: flex-end;
                    justify-content: center;
                    position: relative;
                }

                .bar {
                    width: 16px;
                    max-width: 40%; /* Responsive width constraint */
                    background: ${BRAND_COLORS.tealGreen};
                    border-radius: 20px 20px 0 0;
                    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                }

                .bar-group:hover .bar {
                    background: ${BRAND_COLORS.deepBlue};
                    transform: scaleY(1.05);
                    box-shadow: 0 4px 12px rgba(26, 58, 134, 0.15);
                }

                .day-label {
                    font-size: 12px;
                    color: ${BRAND_COLORS.mediumGray};
                    font-weight: 500;
                    margin-top: ${SPACING.md};
                }

                @media (max-width: 480px) {
                    .bars-container {
                        height: 150px;
                    }
                    .bar {
                        width: 12px;
                    }
                    .day-label {
                        font-size: 10px;
                    }
                    .value-label {
                        font-size: 10px;
                    }
                }

                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }

                @keyframes slideUp {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>
        </div>
    );
};
